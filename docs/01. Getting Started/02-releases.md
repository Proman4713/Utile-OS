> [!WARNING]
> Due to the very early-stage nature of the Utile OS project, I advise you to take everything said here with a grain of salt and be ready for drastic changes.

## Nomenclature
One of the first things you're gonna need to understand when you work on this project is when to say 'Utile', 'Utile OS', 'Utile 26' and 'Utile OS 26' across all places where our OS's name might pop up:
- **Utile**:
	- in file and directory names (e.g., `/usr/share/pixmaps/utile-logo.svg`, `/boot/grub/themes/utile/`, `/etc/dconf/db/local.d/zz99_utile_defaults`)
	- in Debian package names (e.g., `utile-desktop`, `utile-gnome-defaults`, `utile-wallpapers`)
	- in shorthand IDs (e.g., `ID=utile` in `/etc/os-release`)
	- in marketing or logos
	- in any Utile app names (e.g., `Utile App Store`)
	- in internal metadata (e.g., `Utile Artistic` in `/usr/share/gnome-background-properties/abstract-wallpapers.xml`)
	- in casual discussion
- **Utile OS**:
	- in user-facing version-agnostic text across the system (e.g., `Install Utile OS`, `Utile OS` in GRUB)
	- in general OS name declarations (e.g., `NAME="Utile OS"` in `/etc/os-release`)
	- in formal references (e.g., `Utile OS comes with ABSOLUTELY NO WARRANTY` in `/etc/legal`)
- **Utile 26**:
	- in public announcements, blog posts, PR mentions, etc.
	- This should be avoided in most other cases; preferably kept only for casual discussion.
- **Utile OS 26**:
	- in user-facing version-specific text (e.g., `Utile OS 26 has experienced an internal error.` and other error messages, `Utile OS 26` in Settings > System > About)
	- in OS-differentiating locations (e.g., `PRETTY_NAME="Utile OS 26"` in `/etc/os-release`, which is used by neofetch/fastfetch, `Utile OS 26` in the post-install walkthrough dialogue). In other words, places where screenshots are taken.

Apps or services that automatically pick the OS name from `/etc/os-release` or similar files are out of scope.

## Codenames
Utile follows a clear but fun naming scheme. It combines an adjective and a technical word starting with the same letter, starting with A for Utile OS's first release (26) and continuing from there. Utile OS codenames follow the same naming scheme as Ubuntu's (adjective-only in files and code; full name in `/etc/os-release` and other user-facing text).
|	Adjective	|	Tech Word	|	Version	|	Upstream	|
|	:------:	|	:-------:	|	:-----:	|	:-----:		|
|	Abstract	|	Assembly	|	26		|	26.04.1		|
|	Bloated		|	Binaries	|	27		|	26.04.3		|
|	Clean		|	Code		|	28		|	28.04.1		|
|	Dazzling	|	Distribution|	29		|	28.04.3		|
|	Egregious	|	Error		|	30		|	30.04.1		|
|	Fractured	|	Filesystem	|	31		|	30.04.3		|
|	Gorgeous	|	Graphics	|	32		|	32.04.1		|
|	Helpful		|	Heuristic	|	33		|	32.04.3		|
|	Interwoven	|	Internet	|	34		|	34.04.1		|
|	Jittery		|	Joystick	|	35		|	34.04.3		|
|	Kinetic		|	Kernel		|	36		|	36.04.1		|

This naturally brings the discussion to the release cycle.

## Release Cycle
Utile OS is based on Ubuntu, a stable, reliable distribution that provides one LTS upgrade every two years that's supported for 5 years after that without Ubuntu Pro. Ubuntu interim releases aren't as stable as LTS releases, despite their offering of new features, and thus aren't supported by Utile OS. But I still want to offer more frequent upgrades than the standard Ubuntu LTS cycle, which only gives updates every 2 years. Therefore, Utile OS releases will be scheduled for August each year. This should already make sense given the previous table of codenames.

Let's take the [release cycle of Ubuntu 24.04](https://documentation.ubuntu.com/release-notes/24.04/schedule/) - the last LTS - for example. Ubuntu **24.04** LTS was released on **April 25th** 2024, similar to this year's **26.04** (released on **April 23rd**). This is *before* LTS upgrade prompts are sent to LTS users, since the standard LTS version isn't stable enough. This title goes to the **LTS .1** release, which, for **24.04.1**, was released on **August 29th** 2024. Ubuntu **22.04.1** was also released in **August**, and Ubuntu **26.04.1** LTS is scheduled for **August** as well.

This makes the August release cycle for Utile OS very robust, as it immediately jumps to the stable version of the next Ubuntu LTS and lets me work on the upgrade process from April to August.

But this only makes sense if the August .1 plan worked *every* year, which it doesn't, since Ubuntu LTS versions are released only every two years, and interim releases are supported for only 9 months, which isn't adequate for a 12-month upgrade cycle.

Therefore, for odd-year Augusts, when no new Ubuntu LTS versions are released, Utile is going to rely on Ubuntu LTS .3 releases, which are released the August after the previous .1 release, and mostly serve as bug fixes only, but can be used as an opportunity for Utile OS to ship new features, GNOME extensions, etcetera.

Given all of the above, I see little need to clutter Utile OS version numbers with multiple point segments, so **Ubuntu 26.04.1** will just translate to **Utile OS 26**, **Ubuntu 26.04.3** will translate to **Utile OS 27**, and so on.

I am unsure of whether I will be able to work on .2 and .4 LTS releases as well, but if I can, they will be .1 releases for their Utile OS counterparts rather than feature upgrades. So, assuming that I'll have the time and energy to do that:
- **Ubuntu 26.04.1** will become **Utile OS 26**
- **Ubuntu 26.04.2** will become **Utile OS 26.1**
- **Ubuntu 26.04.3** will become **Utile OS 27**
- **Ubuntu 26.04.4** will become **Utile OS 27.1**

This also puts the Utile OS .1 releases on a very consistent **February** schedule, and the major Utile OS upgrades on the already discussed **August** schedule. For now, however, only August releases are expected.