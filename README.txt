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
  * The language selector (EN) is a placeholder for the 14 language versions.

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
