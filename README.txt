LORD WAVERLEY WEBSITE: DESIGN HANDOVER
=======================================

Open index.html in any web browser to view the site. No build step or server is needed.

CONTENTS
  index.html                 Homepage (hero, advisory, Country Insights, articles, biography, contact)
  country-insights.html      Country Insights page with working search and region filter
  articles-speeches.html     All Articles & Speeches, in the original order, with filters by type
  assets/styles.css          All styling (colours are set as variables at the top of the file)
  assets/images/             Portrait photograph
  design-source/             Original design canvas files, for reference only

COLOUR PALETTE
  Navy            #0E1A2B   header, hero, footer, Paper cards
  Champagne       #DCCBA4   accent, buttons, statistics band
  Slate teal      #2F4B57   contact section, Video and Speech cards
  Bronze          #7A5C2E   small labels and links
  Paper           #F7F5F0   page background
  Region tints    Africa #F2E8D2 · Middle East #F5E3D5 · Eurasia #DFE6F0 · Asia #DFECE6
                  Latin America #F0DFE2 · Caribbean #EAE3F1

FONTS (Google Fonts)
  Cormorant Garamond (headings) and Inter (body text)

NOTES FOR THE DEVELOPER
  * Country Insights lists all 157 countries with links to the HTML and PDF Gateway Guides.
    guide.html embeds the selected guide with the site menu, a back link and PDF download.
    assets/guide-viewer.js contains the country-to-file catalogue.
    The individual source guides do not need a copy of the site menu.
  * Guide files are stored in assets/guides/html/ and assets/guides/pdf/.
  * Article links point to the existing files on www.lordwaverley.com.

COUNTRY NAMING
  * Timor-Leste must be shown as "East Timor" in headings and lists:
      - Country Insights and Gateway Guides lists: "East Timor" (Asia, South East)
      - Gateway Guide heading: "East Timor: Waverley Gateway Guide"
      - Page title: "East Timor | Waverley Gateway Guide"
    Already applied in assets/guides/html/east-timor.html and the guide catalogue.
    Leave official organisation names in the body text unchanged, for example
    "Banking and Payments Authority of Timor-Leste" and "TradeInvest Timor-Leste".
    The same applies to Cabo Verde, shown as "Cape Verde".

25 OCTOBER 2026 UPDATE
  * Homepage and Country Insights incorporate the supplied 25 October pages.
  * Six regions: Africa 55, Middle East 14, Eurasia 11, Asia 28,
    Latin America 19, Caribbean 30. Existing Americas links still show all 49.
  * Hero region links open the matching filter. Existing #all-countries links work.
  * The supplied portrait is identical to assets/images/lord-waverley-portrait.jpg;
    the homepage uses that existing file. No root images directory is needed.
  * Both updated pages include their own styles. assets/styles.css continues
    to style the guide viewer and articles page.

28 NOVEMBER 2026 CATCH-UP UPDATE
  * Applied the supplied catch-up package to 104 HTML guides and their PDFs.
  * Existing routes, regional styling, Cape Verde and East Timor names are preserved.
  * The complete 209-country summary catalogue is in assets/guides/gateway-guide-cards.json.
  * Guide HTML, PDF and viewer cache versions are 20261128.

LANGUAGES
  * English is the root language. Translated copies of the four main pages sit in language folders:
    fr es es-mx es-ar es-co es-cl pt pt-br de it ru uk kk uz ar fa he tr hi zh ja ko id sv no da hu pl nl fi is et lv lt cs sk sl hr sr mk bg ro el sq hy vi bn tg ky mn ka az ur th ms sw be bs cnr ca ga lb mt (for example /fr/index.html; es is Spain, es-mx Mexico, es-ar Argentina, es-co Colombia, es-cl Chile, pt Portugal, pt-br Brazil).
  * On a first visit, assets/i18n.js opens the visitor's browser language if it is one of these,
    otherwise English. The language menu in the header lets visitors switch, and their choice is remembered.
  * Gateway Guides, articles and other documents stay in English.
  * The language folders are generated. Do not edit them by hand. After changing an English page, run:
        python3 tools/build_i18n.py
    Translations are in i18n/<lang>.json, item by item against i18n/en.json. The script lists any
    English text that has no translation yet; it shows in English on the translated pages until added.
  * Visitors whose browser is in English (or a language the site does not have) see no language menu.
    Visitors in a translated language see that language and English. To check every language,
    add ?languages=all to any page address (for example lordwaverley.com/?languages=all); the full
    menu then stays on in that browser until ?languages=off is used.
  * Arabic, Persian, Urdu and Hebrew pages are laid out right to left. Script fonts for Arabic, Persian, Hebrew, Urdu, Hindi, Bengali, Thai, Armenian and Georgian
    are in assets/fonts (SIL Open Font License).

SUPPLIER REGISTRATION (ON HOLD)
  * The "Register as a Supplier" form is built and translated but its button is removed from the
    home page for now. The form is still in index.html (dialog id "supplier-form") with fields:
    Name, Organisation, Website, Email, Sector, Country, Preferred marketplace, Services offered,
    all required. It can be opened directly with index.html#register-supplier.
  * To bring it back: add a button with the attribute data-open-supplier to the hero buttons.
  * It currently posts to FormSubmit, which did not work reliably. The plan is to switch to
    Web3Forms (web3forms.com): get an access key for office@lordwaverley.com, then post to
    https://api.web3forms.com/submit with the access_key field.
