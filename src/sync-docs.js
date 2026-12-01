const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');
const slugify = require('slugify');
const { Cloudflare } = require('cloudflare');

const client = new Cloudflare({
	apiToken: process.env.CLOUDFLARE_API_TOKEN
});

async function queryDatabase(sql='', bindings=[]) {
	return await client.d1.database.query(process.env.D1_DATABASE_ID, {
		account_id: process.env.CLOUDFLARE_ACCOUNT_ID,
		sql,
		params: bindings
	});
}

let docTree = {};
const DOCS_DIR = path.join(__dirname, '..', 'docs');

// Doesn't work on Windows, but who cares about Windows /s
const indexFilenames = fs.readdirSync(DOCS_DIR, { recursive: true }).filter(relativeFilepath => relativeFilepath.endsWith('/index.md') || relativeFilepath === 'index.md');

for (const indexFilename of indexFilenames) {
	const filepath = path.join(DOCS_DIR, indexFilename);

	const isRoot = indexFilename === 'index.md';

	const index = fs.readFileSync(filepath, { encoding: 'utf-8' });
	
	const { data: metadata } = matter(index);
	
	for (const articleFilename in metadata) {
		//! We only allow one level
		// TODO: Document this fact as part of the documentation
		const sectionName = path.dirname(indexFilename);

		const slug = articleFilename.replace(/\.md$/, '');
		const title = metadata[articleFilename];
		const content = fs.readFileSync(path.join(DOCS_DIR, isRoot ? '' : sectionName, articleFilename), { encoding: 'utf-8' });

		(
			docTree[isRoot ? 'root' : sectionName] ??= {}
		)[slug] = { title, content };
	}
}

async function syncDatabase() {
	// Delete any sections that are no longer present in the docs
	console.log('Pruning any leftover sections from the database...');
	await queryDatabase(
		`DELETE FROM cached_docs_sections WHERE name NOT IN ( SELECT value FROM json_each(?) );`,
		[JSON.stringify(Object.keys(docTree))]
	);
	
	for (const sectionName in docTree) {
		console.log(`Syncing section: ${sectionName}...`);
		const sectionSlug = slugify(sectionName, { lower: true, strict: true });

		// Insert section in the database or harmlessly keep it
		await queryDatabase(
			'INSERT INTO cached_docs_sections (name, slug) VALUES (?, ?) ON CONFLICT (name) DO UPDATE SET slug = EXCLUDED.slug;',
			[sectionName, sectionSlug]
		);

		// Delete any articles in this section that are no longer present in the docs
		await queryDatabase(
			'DELETE FROM cached_docs_articles WHERE cached_docs_section_name = ? AND slug NOT IN ( SELECT value FROM json_each(?) );',
			[sectionName, JSON.stringify(Object.keys(docTree[sectionName]))]
		);
	
		for (const slug in docTree[sectionName]) {
			console.log(`Syncing article: ${slug} in section: ${sectionName}...`);
			const { title } = docTree[sectionName][slug];

			// Insert or update the article in the database
			await queryDatabase(
				'INSERT INTO cached_docs_articles (cached_docs_section_name, slug, title) VALUES (?, ?, ?) ON CONFLICT (cached_docs_section_name, slug) DO UPDATE SET title = EXCLUDED.title;',
				[sectionName, slug, title]
			);
		}
	}
}

syncDatabase().then(() => {
	console.log('Documentation synced to database successfully.');
}).catch(err => {
	console.error('Error syncing documentation to database:', err);
	process.exit(1);
});