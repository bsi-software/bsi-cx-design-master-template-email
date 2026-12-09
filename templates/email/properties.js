const {css} = require('@bsi-cx/design-build');

/* ============================================================= */
/*	                           Colors	                         */
/* ============================================================= */

/* ------------------------ Base Colors ------------------------ */

const primaryColor = css.color('#16616d');
const secondaryColor = css.color('#ff7d00');

const lightColor = css.color('#ffffff');
const darkColor = css.color('#000000');

const lightGrey = css.color('#e6e6e6');
const darkGrey = css.color('#383e42');

const backgroundLight = css.color('#f4f4f4');
const backgroundMedium = css.color('#efe3d4');
const backgroundDark = css.color('#7c3d01');

/* --------------- Social Media Follow (see below) --------------- */
// Defined once here, reused below both as individual 'followXxxURL/Hidden/Img' overrides and inside the full 'socialMediaFollow' override, to avoid duplicating the same values in two places.

/* -------------------- Social Media URLs ---------------------- */
// const followLinkedinURL = 'https://de.linkedin.com/';
// const followXURL = 'https://www.twitter.com/';
// const followYoutubeURL = 'https://www.youtube.com/';
// const followFacebookURL = 'https://www.facebook.com/';
// const followInstagramURL = 'https://www.instagram.com/';
// const followPinterestURL = 'https://www.pinterest.com/';
// const followSnapchatURL = 'https://www.snapchat.com/';
// const followKununuURL = 'https://www.kununu.com/';

/* ------------------------- Hide icons ------------------------- */
// Set the following 'hidden' consts to true above, if you want the respective social media icons to be hidden.

// const followLinkedinHidden = false;
// const followXHidden = false;
// const followYoutubeHidden = false;
// const followFacebookHidden = false;
// const followInstagramHidden = false;
// const followPinterestHidden = false;
// const followSnapchatHidden = false;
// const followKununuHidden = false;

/* ------------------------- Custom icons ------------------------- */
// Note: 'followXxxImg' is only needed if you want to replace the bundled icon (e.g. with a differently colored/shaped variant). custom images must be relative to this file.
// We recommend to place them in the 'static' folder. The path to the 'static' folder can be specified with the 'staticImgPath' constant, which must be uncommented below to use it.

// const staticImgPath = '../../node_modules/@bsi-cx/design-standard-library-email/static';

// const followLinkedinImg = css.url(__dirname, staticImgPath, 'linkedin.png');
// const followXImg = css.url(__dirname, staticImgPath, 'x-twitter.png');
// const followYoutubeImg = css.url(__dirname, staticImgPath, 'youtube.png');
// const followFacebookImg = css.url(__dirname, staticImgPath, 'facebook.png');
// const followInstagramImg = css.url(__dirname, staticImgPath, 'instagram.png');
// const followPinterestImg = css.url(__dirname, staticImgPath, 'pinterest.png');
// const followSnapchatImg = css.url(__dirname, staticImgPath, 'snapchat.png');
// const followKununuImg = css.url(__dirname, staticImgPath, 'kununu.png');

/*	                           Layout	                           */
/* ============================================================= */
// Width of e-mail layout in px
// IMPORTANT: MUST be a multiple of 12
// Reason: This ensures that two-columns and three-columns receive whole and even numbers, which are needed for correct display in Outlook.
const layoutPadding = 36;
const layoutWidth = 708 + layoutPadding;
const columnWidth = 660 + layoutPadding;

module.exports = {
  primaryColor,
  secondaryColor,
  lightColor,
  darkColor,
  lightGrey,
  darkGrey,
  backgroundLight,
  backgroundMedium,
  backgroundDark,


  /* --------------------- Dark Mode ------------------------ */

  // Property to control the use of standard dark-mode stylings
  // If set to true, the dark-mode stylings will be overridden by our stylings.
  // If set to false, no dark-mode stylings will be applied.
  darkModeActive: false,
  disableScssVariables: true,

  // Non-specific dark-mode base colors
  darkModeBaseTextColor: lightColor,
  darkModeBaseBackgroundColor: darkColor,


  /* --------------------- Background Colors --------------------- */

  // Elements using layoutBaseBackgroundColor: layout base
  layoutBaseBackgroundColor: lightColor,

  // A bright and neutral color should be chosen here, a discrete color matching the primary or secondary color can be generated here: https://mycolor.space/
  // Elements using layoutColoredBackgroundColor: layout with background color
  layoutColoredBackgroundColor: backgroundLight,
  layoutColoredBackgroundColorDarkMode: darkGrey,

  // Elements using highlightedBackgroundColor: highlighted content
  highlightBackgroundColor: backgroundMedium,
  highlightBackgroundColorDarkMode: backgroundDark,

  // Sets the border properties. Elements using highlightedBorder: highlighted content
  // 'highlighted-border-none'
  // 'highlighted-border-primaryColor'
  // 'highlighted-border-secondaryColor'
  // 'highlighted-border-lightColor'
  // 'highlighted-border-darkColor'
  highlightedBorder: 'highlighted-border-none',
  
  // Elements using eventBackgroundColor: event
  eventBackgroundColor: secondaryColor,

  // Elements using footerBackgroundColor: footer layout base
  footerDarkBackgroundColor: darkGrey,
  // Elements using footerLightBackgroundColor: footer layout light
  footerLightBackgroundColor: lightColor,

  /* ------------------------ Text Colors ------------------------ */

  // Elements using textColor: text, header date, image caption
  baseTextColor: darkColor,

  // Elements using titleColor: heading 1, heading 2, heading 3
  titleTextColor: primaryColor,

  // Elements using eventTextColor: event
  eventTextColor: lightColor,

  // Elements using footerTextColor: footer address, 1 footer column, 2 footer column
  footerDarkTextColor: lightColor,
  // Elements using footerLightTextColor: footer address, 1 footer column, 2 footer column
  footerLightTextColor: darkColor,

  /* ---------------------- Button Colors ------------------------ */

  // Elements using buttonTextColor: CTA button left aligned, CTA button center aligned, CTA button right aligned
  buttonTextColor: lightColor,

  // Elements using buttonBorderColor: CTA button left aligned, CTA button center aligned, CTA button right aligned
  buttonBorderColor: primaryColor,

  // Elements using buttonBackgroundColor: CTA button left aligned, CTA button center aligned, CTA button right aligned
  buttonBackgroundColor: primaryColor,

  /* -------------------------- Link Colors --------------------------- */

  // Elements using linkColor: linked text in pre-header, fallback for unstyled links
  linkColor: secondaryColor,

  // Only available as of CX 23.2:
  // Color of CX placeholder links, e.g. [Unsubscribe from newsletter|unsubscribe]
  // Placeholder links within layout base
  placeholderLinkColorLayoutBase: primaryColor,
  // Placeholder links within layout colored
  placeholderLinkColorLayoutColored: secondaryColor,
  // Placeholder links within footer dark
  placeholderLinkColorFooterDark: lightColor,
  // Placeholder links within footer light
  placeholderLinkColorFooterLight: darkGrey,

  /* -------------------------- Others --------------------------- */

  // Elements using dividerColor: divider
  dividerColor: lightGrey,

  /* ---------------------------- NPS -----------------------------*/
  // Setting to determine whether the NPS form should start at 0 or 1
  npsStartWith0: true,


  /* ============================================================= */
  /*	                           Fonts	                           */
  /* ============================================================= */

  // List for web safe CSS fonts: https://www.cssfontstack.com/
  // List for choosing fallback fonts: https://help.campaignmonitor.com/email-builder-font-compatibility

  // Elements using baseFontFamily: text, header date, pre-header, footer address, image caption
  baseFontFamily: 'Open Sans, Segoe UI, Apple SD Gothic Neo, Lucida Grande, Lucida Sans Unicode, sans‑serif, Trebuchet MS',

  // Elements using titleFontFamily: heading 1, heading 2, heading 3
  titleFontFamily: 'Calibri, Carlito, PT Sans, Trebuchet MS, sans‑serif, Tahoma, Verdana, Trebuchet MS',

  // Elements using buttonFontFamily: CTA button left aligned, CTA button center aligned, CTA button right aligned
  buttonFontFamily: 'Open Sans, Segoe UI, Apple SD Gothic Neo, Lucida Grande, Lucida Sans Unicode, sans‑serif, Trebuchet MS',


  /* ============================================================= */
  /*	                           Sizes	                           */
  /* ============================================================= */

  /* ----------------------- Layout width ------------------------ */

  layoutPadding,
  columnWidth,
  // Width of e-mail layout in px
  // IMPORTANT: MUST be a multiple of 12
  // Reason: This ensures that two-columns and three-columns receive whole and even numbers, which are needed for correct display in Outlook.
  layoutWidth,
  // Width of columns in px
  // Elements using colOneWidth: 1 column
  colOneWidth: columnWidth,
  // Elements using colTwoWidth: 2 columns
  colTwoWidth: columnWidth / 2,
  // Elements using colTwoSlimWidth: 2 columns ratio 1:2, 2 columns ratio 2:1
  colTwoSlimWidth: columnWidth / 3,
  // Elements using colTwoWideWidth: 2 columns ratio 1:2, 2 columns ratio 2:1
  colTwoWideWidth: columnWidth / 3 * 2 ,
  // Elements using colThreeWidth: 3 columns
  colThreeWidth: columnWidth / 3,

  // Elements using headerWidth: header image
  headerWidth: columnWidth,
  // Elements using headerHeight: header image
  // If set to 0, then the height will be set automatically based on the image properties.
  // Attention: If a fixed height is defined (not 0), images that are uploaded with an incorrect aspect ratio will be deformed.
  headerHeight: 0,

  // Width of footer columns in px
  // Elements using colOneFooterWidth: 1 footer column
  colOneFooterWidth: 660,
  // Elements using colTwoFooterWidth: 2 footer columns
  colTwoFooterWidth: 300,

  // Width of colored footer
  // If set to "true", the colored background of the footer fills the entire width of the screen.
  // If you want the colored background to be limited in width, set this to "false" and specify the width in pixels in the "footerBackgroundColorWidth" property below.
  footerBackgroundColorFillsFullScreen: true,
  // Uncomment and define, if "footerBackgroundColorFillsFullScreen" is false and the colored background should be limited in width.
  // footerBackgroundColorWidth: 660,

  /* --------------------- Margin / Padding ---------------------- */

  // Margin bottom in px -> Spacing below elements
  // Elements using baseMarginBottom: images, cta (left, center, right), divider, event, header image, pre-header, highlighted content, news snippet, social media follow, table, text, titles
  baseMarginBottom: 12,

  // Inner margin bottom in px -> Spacing below inner image-element
  // Elements using imgInnerMarginBottom: image
  imgInnerMarginBottom: 6,

  // Padding top, right, bottom and left in px -> Spacing around column elements
  // Elements using columnPadding: 1 column, 2 columns, 2 columns ratio 1:2, 2 columns ratio 2:1, 3 columns
  columnPadding: 10,
  // Elements using columnFooterPadding: 1 footer column, 2 footer columns
  columnFooterPadding: 10,

  // Footer paddings in px -> (Colored) space above and below the footer content
  // Elements using footerBasePadding: footer layout base
  footerDarkPaddingTopBottom: 30,
  footerDarkPaddingLeftRight: 4,
  // Elements using footerLightPadding: footer layout light
  footerLightPadding: 4,

  // Spacing below footer link element in px
  // Elements using footerLinkPaddingBottom: footer link
  footerLinkPaddingBottom: 10,

  /* --------------------------- Text ---------------------------- */

  // Font size in px

  // Elements using baseFontSize: images captions, cta (left, center, right), footer link, pre-header, table, text
  baseFontSize: 14,

  // Elements using fontSizeH1: heading 1
  fontSizeH1: 28,
  // Elements using fontSizeH2: heading 2
  fontSizeH2: 24,
  // Elements using fontSizeH3: heading 3
  fontSizeH3: 20,

  // Elements using fontSizePreHeader: Pre-Header
  fontSizePreHeader: 14,
  preHeaderInfoText: 'Pre-header text here. | ',
  preHeaderLinkText: 'View in Browser',

  // Elements using fontSizeNewsTitle: news snippet
  fontSizeNewsTitle: 28,
  // Elements using fontSizeNewsHeadline: news snippet
  fontSizeNewsHeadline: 14,
  // Elements using fontSizeNewsText: news snippet
  fontSizeNewsText: 14,

  // Elements using fontSizeEventText: event
  fontSizeEventText: 16,

  // Line height in px

  // Elements using lineHeightH1: heading 1
  lineHeightH1: 32,
  // Elements using lineHeightH2: heading 2
  lineHeightH2: 28,
  // Elements using lineHeightH3: heading 3
  lineHeightH3: 24,

  // Elements using textLineHeight: text
  textLineHeight: 22,

  /* -------------------------- Images --------------------------- */

  // Width of images in px

  // Elements using imageWidth100Percent: image 100% width
  // calculation: layoutWidth - 20
  imageWidth100Percent: 640,
  // Elements using imageWidth66Percent: image 66% width
  // calculation: layoutWidth = (imageWidth33Percent + 20) + (imageWidth66Percent + 20)
  imageWidth66Percent: 420,
  // Elements using imageWidth50Percent: image 50% width
  // calculation: layoutWidth = (imageWidth50Percent + 20) * 2
  imageWidth50Percent: 310,
  // Elements using imageWidth33Percent: image 33% width
  // calculation: layoutWidth = (imageWidth33Percent + 20) + (imageWidth66Percent + 20)
  // calculation: layoutWidth = (imageWidth33Percent + 20) * 3
  imageWidth33Percent: 200,
  // Elements using imageWidth10Percent: image 10% width
  imageWidth10Percent: 60,

  // add rounded corners to images
  // Please note: this does NOT work in Outlook on Windows!
  // Elements using imageBorderRadius: header image, 
  imageBorderRadius: 0,

  // set the dimension of the header logo. Use either 'logoWidth' OR 'logoHeight', not both
  // Elements using logoWidth and logoHeight: logo
  // logoWidth: 60,
  logoHeight: 60,

  // set the orientation of the Logo
  // allowed values: left, right
  logoAlign: 'left',

  /* -------------------------- Others --------------------------- */

  // Border radius in px -> the greater the radius, the "rounder" the button becomes
  // Elements using the properties below: CTA button left aligned, CTA button center aligned, CTA button right aligned
  buttonBorderRadius: 5,
  // font weight of the button text
  buttonFontWeight: 'normal',
  // font size of the button text
  buttonFontSize: 14,
  // horizontal and vertical spacing between button text and button border -> defines the size of the button
  buttonHorizontalPadding: 30,
  buttonVerticalPadding: 10,
  // if set to true, the button will span the entire width. When set to false, it will resize according to the text length
  buttonFullWidth: false,

  // Height of spacing elements in px
  // Elements using spacerHeightSmall: spacing small
  spacerHeightSmall: 10,
  // Elements using spacerHeightMedium: spacing medium
  spacerHeightMedium: 24,
  // Elements using spacerHeightLarge: spacing large
  spacerHeightLarge: 40,

  // Divider height in px
  // Elements using dividerHeight: divider
  dividerHeight: 2,

  // Height of social media icons in px
  // Elements using socialMediaIconHeight: social media follow
  socialMediaIconHeight: 20,

  // Alignment of social media icons
  // Use one of the following alignment options: 'center', 'left', 'right'
  // Elements using socialMediaIconAlignment: social media follow
  socialMediaIconAlignment: 'center',

  // font weight of news title
  fontWeightNewsText: 'normal',

  /* ============================================================= */
  /*	                          Layout  	                         */
  /* ============================================================= */

  // Elements using alignmentLeft: text, CTA button left aligned
  alignmentLeft: 'left',

  // Elements using alignmentCenter: CTA button center aligned, layout light footer
  alignmentCenter: 'center',

  // Elements using alignmentRight: CTA button right aligned
  alignmentRight: 'right',

  // Sets the image alignment.
  // 'align-left'
  // 'align-center'
  // 'align-right'
  imageAlign: 'align-center',

  // Sets the horizontal footer alignment.
  // 'left'
  // 'center'
  // 'right'
  footerAlign: 'left',

  // Sets the vertical footer alignment.
  // 'vertical-align-footer-top'
  // 'vertical-align-footer-middle'
  // 'vertical-align-footer-bottom'
  footerValign: 'vertical-align-footer-top',
  
  // Footer width in %
  footerWidth: '96%',


  /* ============================================================= */
  /*	                   Social Media Follow                       */
  /* ============================================================= */

  /* -------------------- Social Media URLs ---------------------- */
  // Uncomment together with the matching const of the same name above.
  // followLinkedinURL,
  // followXURL,
  // followYoutubeURL,
  // followFacebookURL,
  // followInstagramURL,
  // followPinterestURL,
  // followSnapchatURL,
  // followKununuURL,

  /* ------------------------- Hide icons ------------------------- */
  // Uncomment together with the matching const of the same name above.
  // followLinkedinHidden,
  // followXHidden,
  // followYoutubeHidden,
  // followFacebookHidden,
  // followInstagramHidden,
  // followPinterestHidden,
  // followSnapchatHidden,
  // followKununuHidden,

  /* ------------------------- Custom icons ------------------------- */
  // Uncomment together with the matching const of the same name above.
  // followLinkedinImg,
  // followXImg,
  // followYoutubeImg,
  // followFacebookImg,
  // followInstagramImg,
  // followPinterestImg,
  // followSnapchatImg,
  // followKununuImg,

  // Uncomment this section to fully replace the list of available social networks (e.g. to use a different set of networks, or to reorder them).
  // Reuses the same consts defined above, so a value only ever needs to change in one place. custom images must be relative to this file. We recommend to place them in the 'static' folder
  // The path to the 'static' folder can be specified with the 'staticImgPath' constant. To do this, the constant 'const staticImgPath' must be uncommented above.
  // CAUTION:
  // - adding new social elements would lead to uncaught errors while updating an existing design
  // - As of february 2024, we strongly recommend to only customize the list of social networks at the beginning of the project
  // - Refer to ticket #376364 to see whether this has been resolved in CX
  // socialMediaFollow: [{
  //     name: 'LinkedIn',
  //     img: followLinkedinImg,
  //     url: followLinkedinURL,
  //     hidden: followLinkedinHidden
  //   }, {
  //     name: 'X (Twitter)',
  //     img: followXImg,
  //     url: followXURL,
  //     hidden: followXHidden
  //   }, {
  //     name: 'YouTube',
  //     img: followYoutubeImg,
  //     url: followYoutubeURL,
  //     hidden: followYoutubeHidden
  //   }, {
  //     name: 'Facebook',
  //     img: followFacebookImg,
  //     url: followFacebookURL,
  //     hidden: followFacebookHidden
  //   }, {
  //     name: 'Instagram',
  //     img: followInstagramImg,
  //     url: followInstagramURL,
  //     hidden: followInstagramHidden
  //   }, {
  //     name: 'Pinterest',
  //     img: followPinterestImg,
  //     url: followPinterestURL,
  //     hidden: followPinterestHidden
  //   }, {
  //     name: 'Snapchat',
  //     img: followSnapchatImg,
  //     url: followSnapchatURL,
  //     hidden: followSnapchatHidden
  //   }, {
  //     name: 'kununu',
  //     img: followKununuImg,
  //     url: followKununuURL,
  //     hidden: followKununuHidden
  //   }
  // ],

  /* ============================================================= */
  /*	                   Smiley Rating	                       */
  /* ============================================================= */

  // alternative (alt) texts for smiley images (text which will be read aloud by screen readers)
  smileyRatingImage1Alt: 'Sehr gut',
  smileyRatingImage2Alt: 'Gut',
  smileyRatingImage3Alt: 'Befriedigend',
  smileyRatingImage4Alt: 'Ausreichend',
  smileyRatingImage5Alt: 'Mangelhaft',

  /* ============================================================= */
  /*	                          Address	                           */
  /* ============================================================= */

  // used in footer address element
  addressPhoneText: '+41 71 000 00 00',
  addressPhoneURL: 'tel:0041710000000',
  addressEmailText: 'info@example.com',
  addressEmailURL: 'mailto:info@example.com',
  addressWebText: 'www.example.com',
  addressWebURL: 'https://www.example.com/',

}