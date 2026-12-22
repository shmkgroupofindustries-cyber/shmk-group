/* ==========================================================================
   SHMK GROUP — Official Corporate Website Script
   Features:
   - Live English / Hindi bilingual switcher (localStorage persisted)
   - Sticky header scroll transformation
   - Responsive mobile drawer navigation
   - IntersectionObserver scroll reveal animations
   - Smooth business division filter chips (businesses.html)
   - No-backend Contact Enquiry composer (Email mailto & WhatsApp link)
   - Dynamic copyright year & active navigation link state
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Central Editable Corporate Contact Configuration
     Update these values once to reflect across mailto / WhatsApp actions.
     ------------------------------------------------------------------------ */
  const SHMK_CONFIG = {
    email: 'shmkgroupofindustries@gmail.com',
    whatsappNumber: '918881527976',
    displayPhone: '+91 88815 27976'
  };

  /* ------------------------------------------------------------------------
     Bilingual Dictionary (English default -> Hindi overrides)
     Every element with [data-i18n="key"] stores its original English text
     automatically on init, so toggling back to English is lossless.
     ------------------------------------------------------------------------ */
  const HI_TRANSLATIONS = {
    // Brand & Navigation
    'brand.tagline': 'भविष्य को सशक्त बनाते हुए',
    'nav.home': 'होम',
    'nav.about': 'हमारे बारे में',
    'nav.businesses': 'हमारे व्यवसाय',
    'nav.leadership': 'नेतृत्व',
    'nav.contact': 'संपर्क करें',
    'nav.skip': 'मुख्य सामग्री पर जाएँ',
    'cta.explore_businesses': 'व्यवसाय देखें',
    'cta.contact_group': 'संपर्क करें',
    'cta.learn_more': 'और जानें',
    'cta.view_division': 'विभाग देखें',
    'cta.founder_profile': 'संस्थापक प्रोफ़ाइल',
    'cta.enquire_division': 'इस विभाग के लिए पूछताछ करें',

    // Common Footer
    'footer.about': 'प्रौद्योगिकी, शिक्षा, स्वास्थ्य सेवा, ताज़ा बाज़ार, इवेंट्स और यात्रा समाधानों पर केंद्रित एक बहु-व्यावसायिक कॉर्पोरेट समूह।',
    'footer.quick_links': 'मुख्य पृष्ठ',
    'footer.divisions': 'व्यावसायिक विभाग',
    'footer.connect': 'संपर्क सूत्र',
    'footer.founded_note': 'स्थापना: 27 नवंबर 2023',
    'footer.founder_note': 'संस्थापक एवं सीईओ: ई. शुभम कुमार वर्मा',
    'footer.copyright': 'SHMK Group। सर्वाधिकार सुरक्षित।',
    'footer.tagline_bottom': 'अवसरों का निर्माण। भविष्य का सशक्तिकरण।',

    // Home — Hero
    'hero.pillars': 'प्रौद्योगिकी • शिक्षा • व्यवसाय • नवाचार',
    'hero.title_plain': 'अवसरों का निर्माण।',
    'hero.title_em': 'भविष्य का सशक्तिकरण।',
    'hero.subtitle': 'SHMK Group एक बहु-व्यावसायिक कॉर्पोरेट समूह है जो प्रौद्योगिकी, शिक्षा, स्वास्थ्य सेवा, ताज़ा बाज़ार, इवेंट्स और यात्रा समाधानों के क्षेत्र में दीर्घकालिक मूल्य का निर्माण कर रहा है।',
    'hero.stat1_val': '06',
    'hero.stat1_lbl': 'मुख्य व्यावसायिक विभाग',
    'hero.stat2_val': '02',
    'hero.stat2_lbl': 'भविष्य की पहलें',
    'hero.stat3_val': '2023',
    'hero.stat3_lbl': 'स्थापना वर्ष (27 नवंबर)',
    'hero.stat4_val': '04',
    'hero.stat4_lbl': 'विकास के स्तंभ',

    // Home — Ticker
    'ticker.tech': 'प्रौद्योगिकी समाधान',
    'ticker.edu': 'शिक्षा और कौशल विकास',
    'ticker.pharma': 'फार्मा और स्वास्थ्य सेवा',
    'ticker.market': 'ताज़ा बाज़ार वितरण',
    'ticker.events': 'कॉर्पोरेट एवं सामाजिक इवेंट्स',
    'ticker.travel': 'यात्रा एवं परिवहन',

    // Home — Group Introduction
    'home.intro.eyebrow': 'समूह परिचय',
    'home.intro.title': 'दीर्घकालिक प्रभाव के लिए निर्मित एक आधुनिक बहु-व्यावसायिक समूह',
    'home.intro.p1': '27 नवंबर 2023 को स्थापित, SHMK Group एक स्पष्ट उद्देश्य के साथ स्थापित किया गया था: एक ही कॉर्पोरेट पहचान के तहत भरोसेमंद, भविष्य-उन्मुख व्यावसायिक विभागों का एक एकीकृत पारिस्थितिकी तंत्र तैयार करना।',
    'home.intro.p2': 'डिजिटल शिक्षा और एंटरप्राइज़ सॉफ़्टवेयर से लेकर स्वास्थ्य जागरूकता, ताज़े उत्पादों के बाज़ार, पेशेवर इवेंट प्रबंधन और आरामदायक यात्रा तक — हमारा प्रत्येक विभाग गुणवत्ता, सत्यनिष्ठा और जन-केंद्रित नवाचार के साझा मानकों से निर्देशित है।',
    'home.intro.caption_left': 'SHMK Group मुख्यालय विज़न',
    'home.intro.caption_right': 'स्थापित · 27 नवंबर 2023',

    // Home — Vision & Mission
    'home.vm.eyebrow': 'उद्देश्य एवं दिशा',
    'home.vm.title': 'हमारी दृष्टि और मिशन',
    'home.vm.vision_label': '01 · हमारी दृष्टि (Vision)',
    'home.vm.vision_title': 'एक विश्वसनीय, बहु-क्षेत्रीय कॉर्पोरेट समूह का निर्माण',
    'home.vm.vision_desc': 'तकनीकी उत्कृष्टता, जिम्मेदार व्यवसाय संचालन और सतत नवाचार के माध्यम से भारत एवं उसके बाहर अवसरों का सृजन करने वाला एक सम्मानजनक बहु-व्यावसायिक समूह बनना।',
    'home.vm.mission_label': '02 · हमारा मिशन (Mission)',
    'home.vm.mission_title': 'प्रत्येक विभाग में मूल्य, विश्वास और सशक्तिकरण',
    'home.vm.mission_desc': 'प्रत्येक व्यावसायिक क्षेत्र में आधुनिक, सुलभ और पेशेवर सेवाएँ प्रदान करना — जहाँ शिक्षा, तकनीक, स्वास्थ्य, वाणिज्य और अनुभव मिलकर व्यक्तियों और उद्यमों के भविष्य को सशक्त बनाएँ।',

    // Home — Founder Preview
    'home.founder.eyebrow': 'नेतृत्व',
    'home.founder.title': 'ई. शुभम कुमार वर्मा',
    'home.founder.role': 'संस्थापक एवं मुख्य कार्यकारी अधिकारी (Founder & CEO), SHMK Group',
    'home.founder.quote': '“सच्ची कॉर्पोरेट विरासत केवल आकार से नहीं, बल्कि उन अवसरों की गुणवत्ता से मापी जाती है जिन्हें हम लोगों, व्यवसायों और समुदायों के लिए निर्मित करते हैं।”',
    'home.founder.bio': 'एक बहु-क्षेत्रीय दृष्टिकोण के साथ SHMK Group की स्थापना करते हुए, ई. शुभम कुमार वर्मा समूह की रणनीति, व्यावसायिक विस्तार और नवाचार-आधारित पहचान का नेतृत्व करते हैं — जहाँ इंजीनियरिंग सोच और मानवीय मूल्य एक साथ चलते हैं।',
    'home.founder.meta1_lbl': 'पदनाम',
    'home.founder.meta1_val': 'संस्थापक एवं सीईओ',
    'home.founder.meta2_lbl': 'स्थापना तिथि',
    'home.founder.meta2_val': '27 नवंबर 2023',
    'home.founder.meta3_lbl': 'मूल क्षेत्र',
    'home.founder.meta3_val': 'प्रौद्योगिकी, शिक्षा और बहु-व्यवसाय',
    'home.founder.meta4_lbl': 'समूह आदर्श वाक्य',
    'home.founder.meta4_val': 'भविष्य को सशक्त बनाते हुए',

    // Home — Business Divisions Overview
    'home.biz.eyebrow': 'व्यावसायिक पारिस्थितिकी तंत्र',
    'home.biz.title': 'हमारे व्यावसायिक विभाग',
    'home.biz.subtitle': 'छह मुख्य व्यावसायिक विभाग और दो भविष्य की समूह-स्तरीय पहलें जो SHMK Group की विविध शक्ति को दर्शाती हैं।',
    'home.biz.view_all': 'सभी विभागों का विवरण देखें',

    // Divisions Short Names & Summaries
    'div1.tag': 'शिक्षा एवं कौशल',
    'div1.title': 'SHMK Tech & Learning',
    'div1.short': 'ऑनलाइन शिक्षण, सामान्य ज्ञान, करियर मार्गदर्शन और डिजिटल व AI कौशल विकास का आधुनिक पारिस्थितिकी तंत्र।',
    'div2.tag': 'सॉफ़्टवेयर एवं AI',
    'div2.title': 'SHMK Technology Solutions',
    'div2.short': 'वेबसाइट डेवलपमेंट, वेब एप्लिकेशन, UI/UX डिज़ाइन, AI समाधान और व्यावसायिक ऑटोमेशन सेवाएँ।',
    'div3.tag': 'स्वास्थ्य एवं फार्मा',
    'div3.title': 'SHMK Pharma Solutions',
    'div3.short': 'फार्मास्यूटिकल समाधान, स्वास्थ्य जागरूकता, चिकित्सा जानकारी और हेल्थकेयर तकनीक पर केंद्रित विभाग।',
    'div4.tag': 'ताज़ा उत्पाद एवं वाणिज्य',
    'div4.title': 'SHMK Fresh Market',
    'div4.short': 'ताज़े फल, सब्ज़ियाँ, दैनिक आवश्यकताएँ, वितरण साझेदारी और खुदरा व थोक आपूर्ति के अवसर।',
    'div5.tag': 'इवेंट्स एवं अनुभव',
    'div5.title': 'SHMK Event Management',
    'div5.short': 'कॉर्पोरेट सम्मेलन, व्यावसायिक आयोजन, विवाह एवं उत्सव योजना तथा ब्रांड प्रचार अनुभव।',
    'div6.tag': 'यात्रा एवं परिवहन',
    'div6.title': 'SHMK Travel & Holidays',
    'div6.short': 'इंटरसिटी परिवहन, बस किराया और लीज़िंग, समूह यात्राएँ और घरेलू अवकाश पैकेज।',

    // Future Initiatives
    'init.badge': 'भविष्य की समूह पहल',
    'init1.title': 'SHMK Business Solutions',
    'init1.desc': 'बढ़ते उद्यमों के लिए रणनीतिक संचालन, ब्रांडिंग और डिजिटल विकास से जुड़ी एकीकृत व्यावसायिक सेवाएँ — सेवा संरचना अंतिम रूप में आने पर औपचारिक रूप से लॉन्च की जाएगी।',
    'init2.title': 'SHMK Consulting Services',
    'init2.desc': 'तकनीकी परिवर्तन, व्यवसाय विस्तार और प्रक्रिया दक्षता हेतु विशेष सलाहकार एवं मार्गदर्शक मंच — SHMK Group के दीर्घकालिक रोडमैप के अंतर्गत।',

    // Home — Why Choose SHMK
    'home.why.eyebrow': 'हमारी पहचान',
    'home.why.title': 'SHMK Group क्यों चुनें',
    'home.why.p1_title': 'बहु-क्षेत्रीय दृष्टिकोण',
    'home.why.p1_desc': 'शिक्षा से लेकर स्वास्थ्य, तकनीक, वाणिज्य और यात्रा तक — एक संगठित समूह संरचना के अंतर्गत छह परस्पर पूरक क्षेत्र।',
    'home.why.p2_title': 'नवाचार-प्रथम सोच',
    'home.why.p2_desc': 'प्रत्येक विभाग में आधुनिक डिजिटल उपकरणों, AI-संचालित कार्यप्रणालियों और भविष्य-उन्मुख मानकों का व्यावहारिक उपयोग।',
    'home.why.p3_title': 'सत्यनिष्ठा एवं पारदर्शिता',
    'home.why.p3_desc': 'ज़िम्मेदार संचालन, लागू नियामक अनुपालन के प्रति सम्मान और प्रत्येक साझेदारी में स्पष्ट कॉर्पोरेट संवाद।',
    'home.why.p4_title': 'जन-केंद्रित मूल्य',
    'home.why.p4_desc': 'ग्राहकों, शिक्षार्थियों, साझेदारों और समुदायों के लिए दीर्घकालिक और सार्थक अवसरों का सृजन।',

    // Home — Announcements
    'home.news.eyebrow': 'समूह समाचार',
    'home.news.title': 'नवीनतम घोषणाएँ',
    'home.news.a1_date': 'दिसंबर 2026',
    'home.news.a1_title': 'आधिकारिक कॉर्पोरेट पोर्टल का शुभारंभ',
    'home.news.a1_desc': 'SHMK Group ने अपने छह मुख्य व्यावसायिक विभागों और नेतृत्व दृष्टि को प्रस्तुत करने हेतु द्विभाषी आधिकारिक वेबसाइट लॉन्च की।',
    'home.news.a2_date': 'रोडमैप 2026–2027',
    'home.news.a2_title': 'भविष्य की समूह पहलों की रूपरेखा',
    'home.news.a2_desc': 'SHMK Business Solutions और SHMK Consulting Services को आगामी समूह-स्तरीय विकास पहलों के रूप में तैयार किया जा रहा है।',
    'home.news.a3_date': '27 नवंबर 2023',
    'home.news.a3_title': 'SHMK Group की स्थापना',
    'home.news.a3_desc': 'ई. शुभम कुमार वर्मा द्वारा प्रौद्योगिकी, शिक्षा, व्यवसाय और नवाचार पर केंद्रित बहु-व्यावसायिक दृष्टिकोण के साथ समूह की स्थापना की गई।',

    // Shared CTA Band
    'cta.band.eyebrow': 'जुड़ें और सहयोग करें',
    'cta.band.title': 'आइए, मिलकर सार्थक भविष्य का निर्माण करें',
    'cta.band.desc': 'चाहे व्यावसायिक साझेदारी हो, परियोजना पूछताछ हो या करियर अवसर — SHMK Group आपके संवाद का स्वागत करता है।',

    // About Page
    'about.hero.eyebrow': 'हमारे बारे में',
    'about.hero.title': 'विश्वास, नवाचार और उद्देश्य से निर्मित समूह',
    'about.hero.lead': '27 नवंबर 2023 को स्थापित SHMK Group का जन्म एक स्पष्ट विचार से हुआ — विविध व्यावसायिक क्षेत्रों को एक अनुशासित, भविष्य-उन्मुख कॉर्पोरेट पहचान के अंतर्गत एकजुट करना।',
    'about.intro.eyebrow': 'कंपनी परिचय',
    'about.intro.title': 'हमारी पहचान और यात्रा',
    'about.intro.p1': 'SHMK Group एक बहु-व्यावसायिक कॉर्पोरेट समूह है जिसे ई. शुभम कुमार वर्मा द्वारा स्थापित किया गया है। हमारा ढाँचा ऐसे आवश्यक और उभरते क्षेत्रों में कार्य करने के लिए बनाया गया है जो लोगों के दैनिक जीवन, करियर, स्वास्थ्य, डिजिटल विकास और अनुभवों को प्रत्यक्ष रूप से प्रभावित करते हैं।',
    'about.intro.p2': 'एक छोटी कंपनी की तरह नहीं बल्कि एक सुसंगठित कॉर्पोरेट समूह की तरह सोचते हुए, हम प्रत्येक विभाग को उसकी विशिष्ट पहचान देते हैं जबकि गुणवत्ता, नैतिकता और दीर्घकालिक विकास के साझा मूल्यों को बनाए रखते हैं।',
    'about.history.eyebrow': 'समूह इतिहास',
    'about.history.title': 'हमारी विकास यात्रा',
    'about.tl1_date': '27 नवंबर 2023',
    'about.tl1_title': 'स्थापना दिवस',
    'about.tl1_desc': 'प्रौद्योगिकी, शिक्षा, व्यवसाय और नवाचार को एक एकीकृत कॉर्पोरेट दृष्टि के तहत लाने के लिए SHMK Group की औपचारिक स्थापना।',
    'about.tl2_date': '2024',
    'about.tl2_title': 'डिजिटल और शिक्षा आधार',
    'about.tl2_desc': 'SHMK Tech & Learning और SHMK Technology Solutions के माध्यम से ज्ञान, कौशल विकास और आधुनिक वेब समाधानों पर प्राथमिक फोकस।',
    'about.tl3_date': '2025 – 2026',
    'about.tl3_title': 'बहु-व्यवसाय विस्तार',
    'about.tl3_desc': 'स्वास्थ्य सेवा (Pharma Solutions), ताज़े उत्पाद (Fresh Market), इवेंट प्रबंधन और यात्रा एवं परिवहन विभागों के साथ छह-स्तंभी कॉर्पोरेट पोर्टफोलियो का निर्माण।',
    'about.tl4_date': 'आगामी वर्ष',
    'about.tl4_title': 'दीर्घकालिक लक्ष्य एवं सलाहकार पहलें',
    'about.tl4_desc': 'SHMK Business Solutions और SHMK Consulting Services की तैयारी के साथ क्षेत्रीय साझेदारी, नियामक अनुपालन-आधारित विस्तार और स्थायी ब्रांड मूल्य का विकास।',
    'about.values.eyebrow': 'मार्गदर्शक सिद्धांत',
    'about.values.title': 'मूल मूल्य एवं कार्य-दर्शन',
    'about.v1_title': 'सत्यनिष्ठा',
    'about.v1_desc': 'हर ग्राहक, साझेदार और समुदाय के साथ पारदर्शी, नैतिक और भरोसेमंद व्यवहार।',
    'about.v2_title': 'उत्कृष्टता',
    'about.v2_desc': 'प्रत्येक विभाग में स्पष्ट मानकों, गुणवत्तापूर्ण निष्पादन और निरंतर सुधार के प्रति प्रतिबद्धता।',
    'about.v3_title': 'नवाचार',
    'about.v3_desc': 'आधुनिक तकनीक, AI और व्यावहारिक सोच का उपयोग करके जटिल आवश्यकताओं के सरल समाधान।',
    'about.v4_title': 'ज़िम्मेदारी',
    'about.v4_desc': 'विशेषकर स्वास्थ्य सेवा और वितरण जैसे संवेदनशील क्षेत्रों में लागू कानूनों व लाइसेंसिंग मानकों का सम्मान।',
    'about.v5_title': 'सशक्तिकरण',
    'about.v5_desc': 'शिक्षा, डिजिटल पहुँच और व्यावसायिक सहयोग के माध्यम से व्यक्तियों व उद्यमों को आगे बढ़ने में सहायता।',
    'about.v6_title': 'दीर्घकालिक दृष्टि',
    'about.v6_desc': 'क्षणिक लाभ के बजाय स्थायी कॉर्पोरेट विश्वसनीयता और संतुलित विकास का निर्माण।',
    'about.phil.eyebrow': 'कंपनी दर्शन',
    'about.phil.title': 'सशक्त प्रणाली। वास्तविक प्रभाव।',
    'about.phil.desc': 'हमारा विश्वास है कि एक मजबूत समूह विभिन्न उद्योगों को अलग-थलग नहीं बल्कि आपस में जुड़े हुए अवसरों के रूप में देखता है। तकनीक शिक्षा को बेहतर बनाती है, प्रबंधन सेवाओं को सुदृढ़ करता है, और विश्वास हर व्यवसाय की सबसे मूल्यवान पूँजी बनता है।',
    'about.goals.eyebrow': 'भविष्य के लक्ष्य',
    'about.goals.title': 'विकास एवं विस्तार योजनाएँ',
    'about.goals.g1': 'सभी छह व्यावसायिक विभागों के लिए स्पष्ट डिजिटल उपस्थिति और मानक सेवा प्रक्रियाएँ स्थापित करना।',
    'about.goals.g2': 'लागू लाइसेंस और नियामक स्वीकृतियों के अनुरूप SHMK Pharma Solutions का चरणबद्ध संचालन।',
    'about.goals.g3': 'व्यावसायिक और आपूर्तिकर्ता साझेदारी नेटवर्क का विस्तार (Fresh Market, Events और Travel)।',
    'about.goals.g4': 'SHMK Business Solutions और SHMK Consulting Services के सेवा पोर्टफोलियो को अंतिम रूप देकर लॉन्च करना।',

    // Businesses Page
    'biz.hero.eyebrow': 'व्यावसायिक पोर्टफोलियो',
    'biz.hero.title': 'विविध क्षेत्र। एक कॉर्पोरेट मानक।',
    'biz.hero.lead': 'SHMK Group के छह मुख्य व्यावसायिक विभागों और दो आगामी समूह-स्तरीय पहलों की विस्तृत सेवाओं, उद्देश्यों और भविष्य की योजनाओं को जानें।',
    'biz.filter.all': 'सभी विभाग',
    'biz.filter.tech': 'तकनीक एवं शिक्षा',
    'biz.filter.health': 'स्वास्थ्य एवं बाज़ार',
    'biz.filter.exp': 'इवेंट्स एवं यात्रा',
    'biz.label.services': 'प्रमुख सेवाएँ एवं क्षेत्र',
    'biz.label.objective': 'मुख्य उद्देश्य',
    'biz.label.future': 'भविष्य की योजना',
    'biz.reg_note': 'नियामक सूचना: वास्तविक फार्मास्यूटिकल एवं चिकित्सा संचालन केवल लागू लाइसेंस और नियामक स्वीकृतियों के अनुसार ही निष्पादित किए जाएँगे।',

    // Division Detailed Copy (Hindi)
    'd1.desc': 'SHMK Tech & Learning एक आधुनिक शिक्षा, प्रौद्योगिकी और कौशल विकास पारिस्थितिकी तंत्र है जो विद्यार्थियों, युवाओं और पेशेवरों को भविष्य के लिए तैयार करता है।',
    'd1.s1': 'ऑनलाइन लर्निंग एवं ट्यूटोरियल्स',
    'd1.s2': 'सामान्य ज्ञान और शैक्षणिक सामग्री',
    'd1.s3': 'करियर मार्गदर्शन एवं दिशा-निर्देश',
    'd1.s4': 'तकनीकी कौशल विकास',
    'd1.s5': 'डिजिटल और AI लर्निंग',
    'd1.s6': 'पेशेवर व्यक्तित्व विकास',
    'd1.obj': 'व्यावहारिक, सरल और भविष्य-उन्मुख ज्ञान को हर शिक्षार्थी तक सुलभ बनाना।',
    'd1.fut': 'संरचित डिजिटल पाठ्यक्रम, कौशल मूल्यांकन और AI-सहायता प्राप्त शिक्षण संसाधनों का विस्तार।',

    'd2.desc': 'SHMK Technology Solutions आधुनिक व्यवसायों और संगठनों को मजबूत डिजिटल उत्पाद, सॉफ़्टवेयर इंजीनियरिंग और ऑटोमेशन समाधान प्रदान करता है।',
    'd2.s1': 'वेबसाइट डेवलपमेंट',
    'd2.s2': 'कस्टम वेब एप्लिकेशन',
    'd2.s3': 'वर्डप्रेस डेवलपमेंट',
    'd2.s4': 'UI/UX डिज़ाइन',
    'd2.s5': 'डिजिटल परिवर्तन एवं परामर्श',
    'd2.s6': 'AI-संचालित समाधान',
    'd2.s7': 'बिज़नेस ऑटोमेशन',
    'd2.obj': 'विश्वसनीय, स्केलेबल और सौंदर्यपूर्ण तकनीक द्वारा व्यवसायों की उत्पादकता बढ़ाना।',
    'd2.fut': 'उद्योग-विशिष्ट SaaS उपकरण, AI कार्यप्रवाह ऑटोमेशन और दीर्घकालिक एंटरप्राइज़ साझेदारियाँ।',

    'd3.desc': 'SHMK Pharma Solutions स्वास्थ्य सेवा और फार्मास्यूटिकल क्षेत्र पर केंद्रित एक उत्तरदायी विभाग है, जो सुरक्षित जानकारी, पहुँच और हेल्थकेयर तकनीक पर ध्यान देता है।',
    'd3.s1': 'फार्मास्यूटिकल समाधान (प्रस्तावित)',
    'd3.s2': 'स्वास्थ्य सेवा जानकारी',
    'd3.s3': 'दवा-संबंधित सेवाएँ (प्रस्तावित)',
    'd3.s4': 'स्वास्थ्य जागरूकता पहलें',
    'd3.s5': 'फार्मास्यूटिकल व्यावसायिक साझेदारी',
    'd3.s6': 'हेल्थकेयर तकनीक समाधान',
    'd3.obj': 'विश्वसनीय जानकारी और मानक स्वास्थ्य सेवा सहयोग के माध्यम से जन-कल्याण को समर्थन देना।',
    'd3.fut': 'लागू लाइसेंस और अनुमोदनों के पूर्ण अनुपालन के साथ वितरण एवं हेल्थटेक क्षमताओं का विकास।',

    'd4.desc': 'SHMK Fresh Market ताज़े उत्पादों और दैनिक आवश्यक वस्तुओं के बाज़ार पर केंद्रित विभाग है जो गुणवत्ता, ताज़गी और कुशल आपूर्ति श्रृंखला को प्राथमिकता देता है।',
    'd4.s1': 'ताज़े फल एवं सब्ज़ियाँ (प्रस्तावित)',
    'd4.s2': 'दैनिक आवश्यक सामग्री',
    'd4.s3': 'ताज़ा उत्पाद वितरण',
    'd4.s4': 'आपूर्तिकर्ता एवं उत्पादक साझेदारी',
    'd4.s5': 'खुदरा (Retail) एवं थोक (Wholesale) अवसर',
    'd4.obj': 'गुणवत्ता-नियंत्रित ताज़े उत्पादों को भरोसेमंद वितरण नेटवर्क के माध्यम से बाज़ार तक पहुँचाना।',
    'd4.fut': 'प्रत्यक्ष उत्पादक सहयोग, कोल्ड-चेन जागरूक आपूर्ति और स्थानीय वितरण विस्तार।',

    'd5.desc': 'SHMK Event Management कॉर्पोरेट आयोजनों, व्यावसायिक सम्मेलनों और स्मरणीय सामाजिक उत्सवों की सुव्यवस्थित योजना एवं पेशेवर निष्पादन करता है।',
    'd5.s1': 'कॉर्पोरेट इवेंट्स एवं मीटिंग्स',
    'd5.s2': 'व्यावसायिक सम्मेलन (Conferences)',
    'd5.s3': 'सामाजिक एवं सामुदायिक आयोजन',
    'd5.s4': 'विवाह एवं उत्सव योजना',
    'd5.s5': 'संपूर्ण इवेंट समन्वय',
    'd5.s6': 'ब्रांड प्रचार एवं अनुभव',
    'd5.obj': 'बारीक योजना, सुरुचिपूर्ण प्रस्तुति और समयबद्ध निष्पादन के साथ हर आयोजन को यादगार बनाना।',
    'd5.fut': 'क्षेत्रीय स्तर पर कॉर्पोरेट समिट, प्रीमियम डेकोर साझेदारी और पूर्ण ब्रांड-एक्सपीरियंस प्रबंधन।',

    'd6.desc': 'SHMK Travel & Holidays आरामदायक, सुरक्षित और सुव्यवस्थित यात्रा, परिवहन तथा पर्यटन सेवाएँ प्रदान करने के लिए समर्पित है।',
    'd6.s1': 'इंटरसिटी परिवहन सेवाएँ',
    'd6.s2': 'बस किराया एवं लीज़िंग',
    'd6.s3': 'समूह यात्राएँ (Group Tours)',
    'd6.s4': 'अवकाश एवं हॉलिडे पैकेज',
    'd6.s5': 'घरेलू यात्रा योजना',
    'd6.s6': 'पर्यटक परिवहन व्यवस्था',
    'd6.obj': 'समूहों, कॉर्पोरेट टीमों और परिवारों के लिए विश्वसनीय, आरामदायक और सहज यात्रा अनुभव देना।',
    'd6.fut': 'आधुनिक बेड़े का विस्तार, कॉर्पोरेट ट्रांज़िट अनुबंध और क्यूरेटेड घरेलू पर्यटन सर्किट।',

    'biz.future.eyebrow': 'समूह-स्तरीय आगामी पहलें',
    'biz.future.title': 'भविष्य के विस्तार क्षेत्र',
    'biz.future.lead': 'जब तक इनकी व्यक्तिगत सेवा संरचना अंतिम रूप नहीं ले लेती, इन दोनों इकाइयों को SHMK Group के भविष्य के विकास स्तंभों के रूप में प्रस्तुत किया गया है।',

    // Leadership Page
    'lead.hero.eyebrow': 'नेतृत्व एवं शासन',
    'lead.hero.title': 'दृष्टिकोण और अनुशासन से संचालित नेतृत्व',
    'lead.hero.lead': 'SHMK Group का नेतृत्व स्पष्ट इंजीनियरिंग सोच, बहु-व्यावसायिक समन्वय और दीर्घकालिक संस्थागत मूल्य निर्माण पर आधारित है।',
    'lead.profile.eyebrow': 'संस्थापक एवं सीईओ प्रोफ़ाइल',
    'lead.profile.p1': 'ई. शुभम कुमार वर्मा, SHMK Group के संस्थापक एवं मुख्य कार्यकारी अधिकारी हैं। 27 नवंबर 2023 को उन्होंने प्रौद्योगिकी, शिक्षा, स्वास्थ्य सेवा, ताज़ा बाज़ार, इवेंट्स और यात्रा को एक सुसंगठित कॉर्पोरेट समूह के अंतर्गत लाने की पहल की।',
    'lead.profile.p2': 'उनका दृष्टिकोण परंपरागत व्यवसाय की विश्वसनीयता को आधुनिक डिजिटल क्षमता के साथ जोड़ने पर केंद्रित है — जिससे SHMK Group का प्रत्येक विभाग ग्राहकों और साझेदारों को एक समान, उच्च-स्तरीय पेशेवर अनुभव प्रदान कर सके।',
    'lead.msg.eyebrow': 'संस्थापक का संदेश',
    'lead.msg.title': 'एक साझा भविष्य की ओर',
    'lead.msg.p1': 'जब मैंने SHMK Group की शुरुआत की, तो लक्ष्य केवल एक व्यवसाय खड़ा करना नहीं था — बल्कि एक ऐसा बहु-क्षेत्रीय कॉर्पोरेट मंच तैयार करना था जो शिक्षा, तकनीक और वास्तविक सेवाओं के माध्यम से लोगों के जीवन में सार्थक बदलाव ला सके।',
    'lead.msg.p2': 'हमारा प्रत्येक विभाग — चाहे वह SHMK Tech & Learning हो, Technology Solutions हो, Pharma Solutions हो, Fresh Market हो, Event Management हो या Travel & Holidays — एक ही सिद्धांत से संचालित है: पहले विश्वास कमाओ, निरंतर सीखते रहो, और हर कार्य को गरिमा व उत्कृष्टता के साथ पूरा करो।',
    'lead.msg.p3': 'आने वाले वर्षों में हमारा प्रयास है कि हम SHMK Group को एक पारदर्शी, ज़िम्मेदार और अवसर-प्रधान समूह के रूप में आगे बढ़ाएँ — जहाँ नए साझेदार, ग्राहक और प्रतिभाएँ गर्व से हमारे साथ जुड़ सकें।',
    'lead.msg.sign': '— ई. शुभम कुमार वर्मा, संस्थापक एवं मुख्य कार्यकारी अधिकारी',
    'lead.phil.eyebrow': 'नेतृत्व दर्शन',
    'lead.phil.title': 'वे सिद्धांत जो हमारे निर्णयों का मार्गदर्शन करते हैं',
    'lead.p1_title': 'स्पष्टता एवं संरचना',
    'lead.p1_desc': 'हर विभाग के लिए परिभाषित भूमिका, स्पष्ट सेवा मानक और व्यवस्थित निष्पादन।',
    'lead.p2_title': 'अनुकूलनशीलता',
    'lead.p2_desc': 'बदलती तकनीक, बाज़ार की ज़रूरतों और AI युग के अनुसार निरंतर विकसित होते रहना।',
    'lead.p3_title': 'साझेदारी मानसिकता',
    'lead.p3_desc': 'आपूर्तिकर्ताओं, ग्राहकों और समुदायों के साथ परस्पर सम्मान पर आधारित दीर्घकालिक संबंध।',
    'lead.p4_title': 'ज़िम्मेदार विस्तार',
    'lead.p4_desc': 'प्रत्येक नए कदम से पहले गुणवत्ता, कानूनी अनुपालन और स्थिरता का गंभीर मूल्यांकन।',

    // Contact Page
    'contact.hero.eyebrow': 'संपर्क करें',
    'contact.hero.title': 'SHMK Group से संवाद प्रारंभ करें',
    'contact.hero.lead': 'व्यावसायिक पूछताछ, रणनीतिक साझेदारी, सेवा परामर्श या करियर अवसरों के लिए सीधे हमारी कॉर्पोरेट टीम से संपर्क करें।',
    'contact.ch.eyebrow': 'सीधे संपर्क माध्यम',
    'contact.ch.title': 'संपर्क विवरण एवं पूछताछ श्रेणियाँ',
    'contact.ch.intro': 'चूँकि यह एक सुरक्षित स्टैटिक वेबसाइट है, इसलिए आप सीधे ईमेल, व्हाट्सएप या दाईं ओर दिए गए त्वरित संदेश निर्माता द्वारा अपना संदेश भेज सकते हैं।',
    'contact.ch1_lbl': 'सामान्य एवं व्यावसायिक पूछताछ',
    'contact.ch1_title': 'व्यावसायिक सहयोग',
    'contact.ch1_desc': 'हमारे छह विभागों की सेवाओं, परियोजनाओं या कोटेशन से संबंधित किसी भी प्रश्न के लिए।',
    'contact.ch2_lbl': 'साझेदारी एवं निवेश',
    'contact.ch2_title': 'रणनीतिक साझेदारी',
    'contact.ch2_desc': 'आपूर्तिकर्ताओं, वितरण भागीदारों, कॉर्पोरेट गठबंधनों और भविष्य की पहलों हेतु।',
    'contact.ch3_lbl': 'प्रतिभा एवं अवसर',
    'contact.ch3_title': 'करियर पूछताछ',
    'contact.ch3_desc': 'SHMK Group के साथ काम करने के इच्छुक उत्साही पेशेवरों एवं सहयोगियों के लिए।',
    'contact.ch4_lbl': 'कॉर्पोरेट ईमेल',
    'contact.ch4_title': 'आधिकारिक पत्राचार',
    'contact.social.lbl': 'आधिकारिक सोशल मीडिया',
    'contact.form.title': 'पूछताछ संदेश तैयार करें',
    'contact.form.sub': 'अपना विवरण भरें और सीधे ईमेल या व्हाट्सएप के माध्यम से तैयार संदेश भेजें — किसी बैकएंड या डेटा संग्रहण की आवश्यकता नहीं।',
    'contact.form.name': 'पूरा नाम',
    'contact.form.email': 'ईमेल पता',
    'contact.form.category': 'पूछताछ का विषय',
    'contact.form.cat_biz': 'व्यावसायिक पूछताछ',
    'contact.form.cat_partner': 'साझेदारी पूछताछ',
    'contact.form.cat_career': 'करियर पूछताछ',
    'contact.form.cat_tech': 'SHMK Tech & Learning / Technology Solutions',
    'contact.form.cat_pharma': 'SHMK Pharma Solutions',
    'contact.form.cat_market': 'SHMK Fresh Market',
    'contact.form.cat_events': 'SHMK Event Management',
    'contact.form.cat_travel': 'SHMK Travel & Holidays',
    'contact.form.message': 'आपका संदेश',
    'contact.form.btn_email': 'ईमेल द्वारा भेजें',
    'contact.form.btn_wa': 'व्हाट्सएप पर भेजें',
    'contact.form.note': 'नोट: आपका संदेश सीधे आपके डिवाइस के ईमेल ऐप या व्हाट्सएप में तैयार रूप में खुलेगा।'
  };

  const originalEnglish = new Map();
  let currentLang = 'en';

  function cacheOriginalText() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!originalEnglish.has(key)) {
        originalEnglish.set(key, el.innerHTML);
      }
    });
    document.querySelectorAll('[data-hi]').forEach((el) => {
      if (!el.hasAttribute('data-en-cache')) {
        el.setAttribute('data-en-cache', el.innerHTML);
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!originalEnglish.has('ph:' + key)) {
        originalEnglish.set('ph:' + key, el.getAttribute('placeholder') || '');
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    try {
      localStorage.setItem('shmk_lang', currentLang);
    } catch (_) {
      /* ignore storage errors */
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (currentLang === 'hi' && HI_TRANSLATIONS[key]) {
        el.innerHTML = HI_TRANSLATIONS[key];
      } else if (originalEnglish.has(key)) {
        el.innerHTML = originalEnglish.get(key);
      }
    });

    document.querySelectorAll('[data-hi]').forEach((el) => {
      if (currentLang === 'hi') {
        el.innerHTML = el.getAttribute('data-hi');
      } else if (el.hasAttribute('data-en-cache')) {
        el.innerHTML = el.getAttribute('data-en-cache');
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function initLanguageToggle() {
    cacheOriginalText();
    const btns = document.querySelectorAll('.lang-btn');
    if (!btns.length) {
      applyLanguage('en');
      return;
    }
    let saved = 'en';
    try {
      saved = localStorage.getItem('shmk_lang') || 'en';
    } catch (_) {
      saved = 'en';
    }
    applyLanguage(saved);

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      toggle.classList.remove('open');
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const willOpen = !drawer.classList.contains('open');
      toggle.classList.toggle('open', willOpen);
      drawer.classList.toggle('open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      document.body.style.overflow = willOpen ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Link Highlighter
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-links > li > a, .mobile-nav-links a').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Business Division Filter Chips (businesses.html)
     ------------------------------------------------------------------------ */
  function initDivisionFilters() {
    const chips = document.querySelectorAll('.filter-chip');
    const sections = document.querySelectorAll('.division-showcase[data-category]');
    if (!chips.length || !sections.length) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter');
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');

        sections.forEach((sec) => {
          const cat = sec.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          sec.style.display = match ? '' : 'none';
          if (match) {
            sec.classList.add('visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Enquiry Composer (No Backend — mailto & WhatsApp)
     ------------------------------------------------------------------------ */
  function initContactComposer() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const emailBtn = document.getElementById('send-email-btn');
    const waBtn = document.getElementById('send-wa-btn');
    const statusEl = document.getElementById('composer-status');

    // Pre-select category if ?division=... query param is present
    const params = new URLSearchParams(window.location.search);
    const divParam = params.get('division');
    const catSelect = document.getElementById('enquiry-category');
    if (divParam && catSelect) {
      const opt = Array.from(catSelect.options).find((o) =>
        o.value.toLowerCase().includes(divParam.toLowerCase())
      );
      if (opt) catSelect.value = opt.value;
    }

    function buildPayload() {
      const name = (document.getElementById('enquiry-name')?.value || '').trim();
      const email = (document.getElementById('enquiry-email')?.value || '').trim();
      const category = catSelect?.value || 'Business Enquiry';
      const message = (document.getElementById('enquiry-message')?.value || '').trim();

      if (!name || !message) {
        statusEl.textContent =
          currentLang === 'hi'
            ? 'कृपया कम से कम अपना नाम और संदेश लिखें।'
            : 'Please enter at least your name and message before sending.';
        return null;
      }

      statusEl.textContent = '';
      const subject = `[SHMK Group] ${category} — ${name}`;
      const body = `Hello SHMK Group Team,\n\nCategory: ${category}\nName: ${name}\nEmail: ${email || 'Not provided'}\n\nMessage:\n${message}\n\nRegards,\n${name}`;
      return { subject, body };
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const data = buildPayload();
        if (!data) return;
        const mailtoUrl = `mailto:${encodeURIComponent(SHMK_CONFIG.email)}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`;
        statusEl.textContent =
          currentLang === 'hi'
            ? 'आपका ईमेल ऐप खोला जा रहा है...'
            : 'Opening your email app with your prepared enquiry...';
        window.location.href = mailtoUrl;
      });
    }

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const data = buildPayload();
        if (!data) return;
        const waUrl = `https://wa.me/${SHMK_CONFIG.whatsappNumber}?text=${encodeURIComponent(data.body)}`;
        statusEl.textContent =
          currentLang === 'hi'
            ? 'व्हाट्सएप नए टैब में खोला जा रहा है...'
            : 'Opening WhatsApp with your prepared message...';
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll('.current-year').forEach((el) => {
      el.textContent = String(year);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Interactive Division Spotlight Tabs (index.html)
     ------------------------------------------------------------------------ */
  function initSpotlightTabs() {
    const tabs = document.querySelectorAll('.spotlight-tab');
    const panels = document.querySelectorAll('.spotlight-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-target');
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        panels.forEach((p) => {
          const isMatch = p.id === target;
          p.classList.toggle('active', isMatch);
          p.setAttribute('aria-hidden', String(!isMatch));
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion (index.html)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('open');
        items.forEach((other) => {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.faq-trigger');
          const otherPanel = other.querySelector('.faq-panel');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.maxHeight = '0px';
        });
        if (willOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Triggered Animated Number Counters
     Elements use data-count-to (target), optional data-count-from,
     data-count-pad (leading zeros), data-count-prefix, data-count-suffix.
     ------------------------------------------------------------------------ */
  function initScrollCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatValue(value, pad, prefix, suffix) {
      const numStr = String(Math.round(value)).padStart(pad, '0');
      return `${prefix}${numStr}${suffix}`;
    }

    function animateCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const from = Number(el.getAttribute('data-count-from') || 0);
      const to = Number(el.getAttribute('data-count-to') || 0);
      const pad = Number(el.getAttribute('data-count-pad') || 0);
      const prefix = el.getAttribute('data-count-prefix') || '';
      const suffix = el.getAttribute('data-count-suffix') || '';
      const duration = Number(el.getAttribute('data-count-duration') || 1500);

      if (reduced || from === to) {
        el.textContent = formatValue(to, pad, prefix, suffix);
        return;
      }

      const start = performance.now();
      el.textContent = formatValue(from, pad, prefix, suffix);

      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        // Smooth easeOutCubic deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = from + (to - from) * eased;
        el.textContent = formatValue(current, pad, prefix, suffix);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = formatValue(to, pad, prefix, suffix);
        }
      }

      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Branded First-Visit Preloader (plays once per browser session)
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    try {
      if (sessionStorage.getItem('shmk_preloader_seen') === '1') return;
      sessionStorage.setItem('shmk_preloader_seen', '1');
    } catch (_) {
      return;
    }

    const loader = document.createElement('div');
    loader.className = 'shmk-preloader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
      <div class="shmk-preloader-ring">
        <div class="shmk-preloader-ring-inner">
          <img src="assets/logo/shmk-official-logo.jpg" alt="">
        </div>
      </div>
      <div class="shmk-preloader-label">SHMK GROUP</div>
    `;
    document.body.appendChild(loader);

    const dismiss = () => {
      loader.classList.add('done');
      window.setTimeout(() => loader.remove(), 520);
    };
    window.setTimeout(dismiss, 620);
  }

  /* ------------------------------------------------------------------------
     Floating Quick-WhatsApp & Back-to-Top Circular Progress Ring
     ------------------------------------------------------------------------ */
  function initFloatingDock() {
    if (document.querySelector('.floating-dock') || document.querySelector('.error-page')) return;

    const dock = document.createElement('div');
    dock.className = 'floating-dock';

    // Back-to-Top button with live circular SVG progress ring
    const btt = document.createElement('button');
    btt.type = 'button';
    btt.className = 'back-to-top';
    btt.setAttribute('aria-label', 'Back to top');
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    btt.innerHTML = `
      <svg class="progress-ring" viewBox="0 0 50 50" aria-hidden="true">
        <circle class="ring-bg" cx="25" cy="25" r="${radius}"></circle>
        <circle class="ring-fg" cx="25" cy="25" r="${radius}" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"></circle>
      </svg>
      <svg class="arrow-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6"/>
      </svg>
    `;
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Floating WhatsApp quick connect
    const wa = document.createElement('a');
    wa.className = 'floating-wa';
    wa.href = `https://wa.me/${SHMK_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello SHMK Group Team, I would like to connect regarding an enquiry.')}`;
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    wa.setAttribute('aria-label', 'Chat with SHMK Group on WhatsApp');
    wa.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.5 3.5A11.8 11.8 0 0 0 2.1 17.7L.5 23.5l6-1.6a11.8 11.8 0 0 0 5.6 1.4h.1a11.8 11.8 0 0 0 8.3-19.8Zm-8.4 17.8h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.6.9 1-3.5-.2-.4a9.8 9.8 0 1 1 8.3 4.6Zm5.4-7.3c-.3-.2-1.7-.8-2-.9s-.5-.2-.7.2-.8.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5a.6.6 0 0 0 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6 18 18 0 0 0 1.8.6 4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3Z"/>
      </svg>
      <span>WhatsApp</span>
    `;

    dock.appendChild(btt);
    dock.appendChild(wa);
    document.body.appendChild(dock);

    const ringFg = btt.querySelector('.ring-fg');
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      if (ringFg) {
        ringFg.style.strokeDashoffset = String(circumference * (1 - ratio));
      }
      btt.classList.toggle('visible', y > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Subtle Desktop Hero Parallax on 3D Lavender Silk Backdrop
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    const heroImg = document.querySelector('.hero-bg img');
    if (!heroImg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight * 1.2) {
            heroImg.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.03)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Mobile Footer Accordion Toggles (+ / -) — active at <= 680px
     Automatically applies to all footer link columns across every page.
     ------------------------------------------------------------------------ */
  function initFooterAccordions() {
    const headings = document.querySelectorAll('.footer-grid .footer-heading');
    if (!headings.length) return;

    const mq = window.matchMedia('(max-width: 680px)');

    headings.forEach((heading, idx) => {
      const col = heading.parentElement;
      const list = col?.querySelector('.footer-links');
      if (!col || !list) return;

      col.classList.add('footer-acc-col');
      const listId = list.id || `footer-acc-panel-${idx + 1}`;
      list.id = listId;
      heading.setAttribute('role', 'button');
      heading.setAttribute('tabindex', '0');
      heading.setAttribute('aria-controls', listId);
      heading.setAttribute('aria-expanded', 'false');

      const toggleCol = () => {
        if (!mq.matches) return;
        const willOpen = !col.classList.contains('open');
        col.classList.toggle('open', willOpen);
        heading.setAttribute('aria-expanded', String(willOpen));
        list.style.maxHeight = willOpen ? `${list.scrollHeight + 16}px` : '0px';
      };

      heading.addEventListener('click', toggleCol);
      heading.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCol();
        }
      });
    });

    const syncMode = () => {
      document.querySelectorAll('.footer-acc-col').forEach((col) => {
        const heading = col.querySelector('.footer-heading');
        const list = col.querySelector('.footer-links');
        if (!heading || !list) return;
        if (mq.matches) {
          heading.setAttribute('tabindex', '0');
          if (!col.classList.contains('open')) {
            heading.setAttribute('aria-expanded', 'false');
            list.style.maxHeight = '0px';
          } else {
            list.style.maxHeight = `${list.scrollHeight + 16}px`;
          }
        } else {
          heading.setAttribute('tabindex', '-1');
          heading.setAttribute('aria-expanded', 'true');
          list.style.maxHeight = '';
          col.classList.remove('open');
        }
      });
    };

    syncMode();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncMode);
    } else {
      mq.addListener(syncMode);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initYear();
    initActiveNav();
    initHeaderScroll();
    initScrollProgress();
    initHeroParallax();
    initMobileMenu();
    initLanguageToggle();
    initScrollReveal();
    initScrollCounters();
    initDivisionFilters();
    initSpotlightTabs();
    initFaqAccordion();
    initFooterAccordions();
    initContactComposer();
    initFloatingDock();
  });
})();
