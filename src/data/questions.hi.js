// Hindi versions of every question, keyed by id. Option order matches the English one.
// English-language questions (synonyms, spelling, grammar) stay in English because the skill being tested is English; their solutions are in Hindi.
export const HI = {
  m1: { text: '240 का 15% कितना होता है?', options: ['32', '36', '38', '40'], explanation: '10% = 24 और 5% = 12, इसलिए 15% = 36।' },
  m2: { text: 'एक ट्रेन 3 घंटे में 180 किमी की दूरी तय करती है। उसकी चाल मीटर/सेकंड में कितनी है?', options: ['16.67', '18', '20', '60'], explanation: '60 किमी/घंटा = 60 × 5/18 = 16.67 मीटर/सेकंड।' },
  m3: { text: '₹5,000 पर 8% वार्षिक दर से 2 वर्ष का साधारण ब्याज कितना होगा?', options: ['₹400', '₹600', '₹800', '₹832'], explanation: 'साधारण ब्याज = 5000 × 8 × 2 / 100 = 800।' },
  m4: { text: 'पहली पाँच सम प्राकृत संख्याओं का औसत है:', options: ['5', '6', '7', '8'], explanation: '(2 + 4 + 6 + 8 + 10) / 5 = 6।' },
  m5: { text: 'यदि x + 1/x = 3 हो, तो x² + 1/x² का मान है:', options: ['7', '9', '11', '6'], explanation: '(x + 1/x)² − 2 = 9 − 2 = 7।' },

  r1: { text: 'अगली संख्या ज्ञात कीजिए: 2, 6, 12, 20, 30, ?', options: ['36', '40', '42', '44'], explanation: 'अंतर क्रमशः 4, 6, 8, 10, 12 हैं।' },
  r2: { text: 'यदि CAT को DBU लिखा जाता है, तो DOG को कैसे लिखा जाएगा?', options: ['EPH', 'CNF', 'EPG', 'FQI'], explanation: 'प्रत्येक अक्षर एक स्थान आगे बढ़ता है।' },
  r3: { text: 'विषम को चुनिए।', options: ['वर्ग', 'त्रिभुज', 'घन', 'आयत'], explanation: 'घन एक ठोस आकृति है, जबकि शेष समतल आकृतियाँ हैं।' },
  r4: { text: 'एक व्यक्ति 3 किमी उत्तर की ओर चलता है, फिर 4 किमी पूर्व की ओर। वह शुरुआती बिंदु से कितनी दूर है?', options: ['7 किमी', '5 किमी', '1 किमी', '12 किमी'], explanation: '√(3² + 4²) = 5 किमी।' },
  r5: { text: 'डॉक्टर : अस्पताल :: शिक्षक : ?', options: ['पुस्तक', 'विद्यालय', 'विद्यार्थी', 'पाठ'], explanation: 'यह कार्यस्थल का संबंध है।' },

  g1: { text: 'भारतीय संविधान का मुख्य शिल्पकार किसे कहा जाता है?', options: ['महात्मा गांधी', 'जवाहरलाल नेहरू', 'बी. आर. अंबेडकर', 'सरदार पटेल'], explanation: 'डॉ. अंबेडकर प्रारूप समिति के अध्यक्ष थे।' },
  g2: { text: 'भारत का संविधान किस तिथि को लागू हुआ?', options: ['15 अगस्त 1947', '26 नवंबर 1949', '26 जनवरी 1950', '2 अक्टूबर 1950'], explanation: 'इसे नवंबर 1949 में अपनाया गया और 26 जनवरी 1950 को लागू किया गया।' },
  g3: { text: 'किस ग्रह को लाल ग्रह कहा जाता है?', options: ['शुक्र', 'मंगल', 'बृहस्पति', 'बुध'], explanation: 'सतह पर मौजूद आयरन ऑक्साइड के कारण मंगल लाल दिखता है।' },
  g4: { text: 'भारतीय रिज़र्व बैंक का मुख्यालय कहाँ स्थित है?', options: ['नई दिल्ली', 'कोलकाता', 'चेन्नई', 'मुंबई'], explanation: 'RBI का मुख्यालय मुंबई में है।' },
  g5: { text: 'प्रकाश संश्लेषण के दौरान पौधे कौन-सी गैस अवशोषित करते हैं?', options: ['ऑक्सीजन', 'नाइट्रोजन', 'कार्बन डाइऑक्साइड', 'हाइड्रोजन'], explanation: 'पौधे CO₂ लेते हैं और ऑक्सीजन छोड़ते हैं।' },

  e1: { text: 'Choose the synonym of "Abundant".', options: ['Scarce', 'Plentiful', 'Tiny', 'Rare'], explanation: 'Abundant का अर्थ है बड़ी मात्रा में उपलब्ध, यानी प्रचुर।' },
  e2: { text: 'Choose the antonym of "Expand".', options: ['Contract', 'Extend', 'Enlarge', 'Spread'], explanation: 'Contract का अर्थ है सिकुड़ना, यानी छोटा होना।' },
  e3: { text: 'Fill in the blank: She has been working here ___ 2019.', options: ['for', 'since', 'from', 'by'], explanation: '"Since" के साथ समय का कोई निश्चित बिंदु आता है।' },
  e4: { text: 'Choose the correctly spelt word.', options: ['Recieve', 'Receive', 'Receeve', 'Receve'], explanation: 'नियम: "i" पहले और "e" बाद में आता है, सिवाय "c" के बाद के।' },
  e5: { text: 'Choose the correct sentence.', options: ['He do not know.', 'He does not knows.', 'He does not know.', 'He not know.'], explanation: '"does not" के बाद क्रिया का मूल रूप आता है।' },
}
