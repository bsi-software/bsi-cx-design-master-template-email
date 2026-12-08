# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Next


## [1.2.8] - 08.12.2026
* Add property for inner margin bottom of image

[1.2.8]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.8


## [1.2.7] - 16.11.2026
* Add properties for padding and width of footer
* Add properties for alignment of image 
* Add properties for border of highlighted content
* Add new content element group "Iterator" with the `product-iterator` and `iterator` elements from the standard library; both are allowed in the layout-base dropzone
* Product-iterator: image prefill depends on the target version (`img-with-style` as of CX 23.2, `img-50` before), content dropzone allows the 2-column elements
* Iterator: dropzone extended with col-two-ratio-1-2 and spacer elements

[1.2.7]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.7


## [1.2.6] - 19.10.2026

* Update `properties.js`: document per-network social media overrides (`followXxxURL`/`followXxxHidden`/`followXxxImg`) introduced in `@bsi-cx/design-standard-library-email`, plus the matching `socialMediaFollow` legacy example
* Set npsStartWith0 to true
* 468205: Update col-one dropzones to allow small images
* Get rid of "@import" warning

[1.2.6]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.6


## [1.2.5] - 08.04.2026

* Add git pipeline to build master-template
* Add conditional color-scheme meta tags for dark-mode support
* Update mail width for Outlook on Windows 11

[1.2.5]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.5


## [1.2.4] - 16.09.2025
* Update conditional style-tags to prevent client-specific padding issue

[1.2.4]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.4


## [1.2.3] - 15.09.2025
* Fix word-break and spacing between table columns on outlook
* Add dark mode property which is used to enable or disable the dark mode style in the browser

[1.2.3]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.3

## [1.2.2] - 06.12.2024

### Fixes
- Add nps survey element
- Export text element with .editor() function where htmlEditorConfig can be customized
- Update logo alignment

[1.2.2]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.2


## [1.2.1] - 19.07.2024

### Fixes
- Better example for social network customization
- Updated readme to explain which elements are deprecated
- Add preview image to the template (#377586)
- fix button cta border in full width mode (#383747)

[1.2.1]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.1


## [1.2.0] - 28.02.2024

### New Features for templates with version CX 23.2:
* Introduced new format for CX styles, which allows DOM manipulations
* Replacement of similar elements by elements with CX styles
* Archiving of elements that are no longer required due to CX styles
* Add styling for CX placeholder/bracket links (e.g. [unsubscribe])

### Other Changes
* Improved accessibility:
    * Keep alt attributes empty if only decorative images are included
    * Smiley rating element: transfer alt texts to properties file
* Social media follow element: replaced Twitter by X
* Add CTA button with full width
* Add fallback styling for links inside formatted texts
* Reset header height so that the header image is not distorted if uploaded with an incorrect aspect ratio
* Set logo dimensions based on height instead of width
* Update properties.js for better customisation
* Dependency updates

[1.2.0]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.2.0


## [1.1.5] - 14.12.2023

### Changes
* Extension of overwriting properties: Social follow alignment
* Dependency updates

[1.1.5]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.5


## [1.1.4] - 22.09.2023

### Changes
* Extension of overwriting properties: Pre-Header text and colored footer width
* Dependency updates

[1.1.4]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.4

## [1.1.3] - 05.06.2023

### Changed
* Major dark mode issues fixed. To solve the remaining, [we are looking for your help](https://github.com/bsi-software/bsi-cx-design-master-template-email/issues/26)

[1.1.3]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.3

## [1.1.2] - 16.02.2023

### Changed
* This package is now pulling the `@bsi-cx/design-standard-library-email` package from NPM
* Bump dependencies

[1.1.2]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.2

## [1.1.1] - 27.12.2022

### Changed
* Bump dependencies, use the new Library 1.1.1 features

For all new features and bug fixes, please refer to the [Library 1.1.1 Release Notes](https://github.com/bsi-software/bsi-cx-design-standard-library-email/releases/tag/1.1.1)

[1.1.1]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.1


## [1.1.0] - 13.12.2022

### Changed
* New properties added to support Library 1.1.0 features
* Support to change the visited link color for CTA Button on Outlook for windows
* Better CSS reset for Outlook
* Dependency updates

Pay attention to the following breaking changes, that came in with the new library release:
* CTA Button: We've added a new default implementation that is more robust among different clients. As a consequence, rounded corners in Outlook are no longer supported. If you intend to keep the previous implementation, set 'buttonLegacyVml: true' in the properties.js
* Dark Footer Layout: the dark background color now spans over the entire width, which is the default use case for most brands.

For all new features and bug fixes, please refer to the [Library 1.1.0 Release Notes](https://github.com/bsi-software/bsi-cx-design-standard-library-email/releases/tag/1.1.0)

[1.1.0]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.1.0

## [1.0.2] - 04.11.2022

### Changed
* Dependency updates
* Outlook Layout improvements
* Explanations for sizing properties

[1.0.2]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.2


## [1.0.1] - 23.08.2022

### Changed
* Add migration guide
* Extend preview

[1.0.1]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.1


## [1.0.0] - 19.08.2022

### Changed
* Extend dropzones in `design.js`
* Add dark mode support
* Bug fixes on various email clients
* Extend two column ratio 2:1 element
* Add german translation of labels

[1.0.0]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.0


## [1.0.0-rc.3] - 25.07.2022

### Changed
* Update dependencies

[1.0.0-rc.3]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.0-rc.3


## [1.0.0-rc.2] - 30.06.2022

### Changed
* Add dropzone allowed elements

[1.0.0-rc.2]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.0-rc.2


## [1.0.0-rc.1] - 28.06.2022

### Added
* Master template for email designs.

[1.0.0-rc.1]: https://github.com/bsi-software/bsi-cx-design-master-template-email/releases/tag/1.0.0-rc.1