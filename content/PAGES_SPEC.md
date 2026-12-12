# Content for bikinigenerator.com (content/home_<lang>.py → HOME dict, content/pages_<lang>.py → PAGES list)

The site promotes the iOS app **Fashion Try On** (App Store id6749896626) — same app as sister sites fashiontryon.app
(online shopping / garments / sizes) and changeclothes.app (aesthetics, color combinations).
**bikinigenerator.com angle: swimwear — see a bikini or swimsuit on your own photo before you buy, swimsuit styles, fit and
color guides, beach outfits.** Tone: body-positive, practical, NEVER sexualized or suggestive, no body shaming, no "beach body"
pressure. Adults only: always say to use only your own photo or a photo of an adult who agreed; never minors.

App facts you may use (from real screens / App Store listing only):
- Fashion Try On (iOS, iPhone & iPad; app UI English). Step 1 Upload Your Photo (full-body). Step 2 Choose Clothing: "Upload"
  your own clothing photo (e.g. a product photo of a swimsuit from any store) or "Browse" the built-in collection (categories
  seen: Shirts, Dresses, Jackets, Pants — NO swimwear category, so for swimwear the user uploads a product photo).
  Step 3 Select Gender: None / Female / Male. Button "Try On Outfit". Result "Your Virtual Try-On Result", Save to Photos,
  Share, Try Another Outfit, View History. Free version includes 1 try-on; in-app purchases for more.
- DO NOT claim: prices, ratings, user numbers, accuracy %, built-in swimwear catalog, size/fit prediction, Android app,
  "generate bikini photos of anyone". The try-on previews style and color, NOT fit or support.

## home_<lang>.py
Copy the exact structure and keys of /Users/asilarslan/fashiontryon/content/home_en.py (read it) and write NEW text for
bikinigenerator.com, with these differences:
- name/locale/badge: en English en_US en-us; de Deutsch de_DE de-de; es Español es_ES es-es; fr Français fr_FR fr-fr.
- hubs: k1 swimsuit styles hub, k2 fit & color guide hub, k3 beach guides hub, t1 swimwear size chart tool, t2 swimsuit finder quiz.
- nav: k1 "Swimsuit styles", k2 "Fit & color", k3 "Beach guides", t1 "Size chart", get.
- title/desc/h1/sub/eyebrow: "AI bikini & swimsuit try-on" angle (e.g. EN title "Bikini Generator: Try On Bikinis & Swimsuits on Your Photo with AI").
- ex_h2/ex_lead/ex_labels/ex: these are the three real app examples (red tiered sundress / floral print blouse / yellow floral
  puff-sleeve top — summer clothes, NOT swimwear). Frame them honestly: "How the try-on works: real results from the app";
  ex names same as template.
- t1 (size chart) dict: same keys as the template's t1 (title, desc, h1, intro, cat, sys, size, cats, table, note, body, faq)
  but cats has EXACT keys: women ("Women's swimsuits & bikinis"), men_trunks ("Men's swim trunks"); body (350-500 words)
  about measuring for swimwear (bust, underbust, waist, hips, torso length for one-pieces), mix-and-match bikini sizes; faq 3-4.
- t2 (swimsuit finder quiz) dict instead of the template's checklist: title, desc, h1, intro, btn ("Find my swimsuit"),
  result ("Your match"), read ("Read the guide"), retake ("Start again"), qs = list of 6 tuples
  (qkey, question, [(answer, style_key) x4]) where style_key is one of the k1 keys below, every k1 key used at least once.
  Questions about activity (lounging, swimming laps, surfing/volleyball, kids/pool), support/coverage preference, which
  feature you want to highlight, preferred neckline, sun coverage, style vibe — framed positively. body (300-450 words), faq (3).
- steps/features/shots_alt (7 screenshots: 1 steps screen, 2 red dress result, 3 clothing picker, 4 floral blouse result,
  5 yellow top result, 6 history, 7 upload own clothing photo), faq (6-8 incl. consent, "can I try on a swimsuit from any store?"
  → yes via Upload with the product photo), cta_*, footer_* (footer_k1 "Swimsuit styles", footer_more "Guides"),
  privacy/terms/support, sticky ("Try a swimsuit on my photo"), consent (own photo or consenting adults only, never minors),
  disclaimer (AI preview of style and color, not fit/support; check the brand's size chart), not_found.
- hub dict: k1, k2, k3 → (title, desc, h1, intro). compat non-English ends with " · app in English" localized.

## pages_<lang>.py
dict(key="triangle-bikini", kind="k1", lang="en", path="/swimwear/triangle-bikini/",
     title="<=65 chars, no site name", desc="140-160 chars", h1="...", intro="2 sentences, plain text",
     body="""HTML 450-650 words: <h2>, <h3>, <p>, <ul>/<ol>/<li>, <b>; optional <ol class="checks"> (each <li><b>Title</b> text</li>)
             and <div class="table-scroll"><table>…</table></div>. Practical: who it suits (positively), support, coverage,
             fabrics, what to check in the product photo/size chart, how to try it on your photo (upload the product photo in Step 2).
             Mention the app 1-2 times.""",
     faq=[("Q?", "A"), ("Q?", "A"), ("Q?", "A")],  # 3-4 real search questions
     related=["key", "key", "key"])  # valid keys
(no img field)

Keys (all 20, this order):
k1 swimsuit styles: triangle-bikini, bandeau-bikini, halter-bikini, high-waisted-bikini, sporty-bikini, one-piece-swimsuit,
                    tankini, swim-dress, mens-swim-trunks
k2 fit & color: swimsuit-for-body-shape, swimwear-colors-skin-tone, how-to-measure-swimsuit-size, swimwear-fabrics-care,
                swimwear-for-sports
k3 beach guides: how-ai-swimwear-try-on-works, buy-swimwear-online, beach-vacation-outfits, cover-ups, pool-party-outfits,
                 beach-packing-list

Paths: EN hubs /swimwear/ /swimsuit-guide/ /beach/ tools /swimwear-size-chart/ /swimsuit-finder/; pages under the hubs.
       DE /de/bademode/ /de/badeanzug-ratgeber/ /de/strand/ tools /de/bademode-groessen/ /de/bikini-finder/
       ES /es/banadores/ /es/guia-banadores/ /es/playa/ tools /es/tallas-bikini/ /es/test-bikini/
       FR /fr/maillots/ /fr/guide-maillot/ /fr/plage/ tools /fr/tailles-maillot/ /fr/quiz-maillot/
       slug lowercase ASCII with hyphens, local search phrase (DE ae/oe/ue/ss, ES ñ→n).

Verify: python3 -c "import sys;sys.path.insert(0,'/Users/asilarslan/bikinigenerator.com');from content.home_XX import HOME;from content.pages_XX import PAGES;print(len(PAGES))"
