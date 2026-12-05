## Structure
We aim to not follow the trend of many tech organisations, especially in the open-source community, whose documentation is scattered across uncountable websites and platforms for each project that they maintain, even if all of those projects tie into one bigger whole.

This makes it difficult for both users and developers trying to learn from them to know where to go to find information, or how one project works with another in order to produce a whole, since the two projects are documented separately. So, the long-term plan for Utile is to have only two permanent sources of documentation:
* utileos.com, though I can't afford that yet ([help me do](https://buymeacoffee.com/codeswallop)):
	* Currently at [utile-os-web.proman4713.workers.dev](https://utile-os-web.proman4713.workers.dev).
	* For end users, this is planned to have user documentation with guides, tutorials, and simplified explanations of concepts required to introduce consumers to the Linux world.
	* Not targeted at platform developers, contributors/maintainers, support agents, experienced users seeking to find information on or debug a specific package, etc&hellip;
	* Should be accompanied by end-user support on that same website, with user-friendly abstractions of technical details and (hopefully) support agents to assist. Akin to [Apple Support](https://support.apple.com/en-gb) or [Microsoft Support](https://support.microsoft.com/en-gb/).
* Smithy, which is intended to be on smithy.utileos.com and includes this article
	* Currently at [utile-os-smithy.proman4713.workers.dev](https://utile-os-smithy.proman4713.workers.dev).
	* For tech savvies, this is planned to have advanced technical writing, development plans, full release notes, relevant subproject documentation, and documentation for the most awkward of processes that go into building Utile OS (or *on* Utile OS) or even Ubuntu.
	* Targeted at platform developers, contributors/maintainers, support agents assisting with topics not available on the main website, or experienced users.
	* Should be accompanied by advanced user support on the same platform, with bug reporting against specific packages and addressing issues to the maintainers themselves.
	* Since Smithy is generally built to be our package archive management service, this is a great solution for maintainers to read documentation and do their work in one place.

Naturally, subprojects *will* end up having their own documentation at one point, but the aim is to put these two sources at the centre of everything so that, if a subproject needs to document things that interact with other subprojects or the bigger project, they do so here.

Currently, both the [`README.md`](https://github.com/Proman4713/Utile-OS/blob/main/README.md) and [`CONTRIBUTING.md`](https://github.com/Proman4713/Utile-OS/blob/main/CONTRIBUTING.md) files on the main `Proman4713/Utile-OS` repository include more than just a little superficial information leading to the main website or Smithy. This is primarily due to both web apps not being maturely developed enough, not having a domain, and the lack of visibility for those apps. My aim is for this to be completely gone by Utile OS 'Bloated Binaries' (the second [release](/docs/01.%20Getting%20Started/02-releases.md)).