const RAW = [
  { subject: 'Maths', icon: '➗', notes: [
    'Percentage = (part ÷ whole) × 100.',
    'Simple interest = P × R × T ÷ 100.',
    'Speed: km/h × 5/18 = m/s.',
    'Average = sum of values ÷ number of values.',
    'a² + b² = (a + b)² − 2ab.',
  ] },
  { subject: 'Reasoning', icon: '🧩', notes: [
    'Number series: check differences first, then ratios and squares.',
    'Coding: compare letter positions (A = 1 … Z = 26).',
    'Directions: draw it, then use Pythagoras for the shortest distance.',
    'Analogy: name the relationship of the first pair before reading options.',
    'Odd one out: find what three options share.',
  ] },
  { subject: 'General Awareness', icon: '🌏', notes: [
    'Constitution adopted 26 November 1949, in force 26 January 1950.',
    'B. R. Ambedkar chaired the Drafting Committee.',
    'RBI was set up in 1935; headquarters in Mumbai.',
    'Bihar became a separate province in 1912; capital Patna.',
    'Mars is called the Red Planet.',
  ] },
  { subject: 'English', icon: '🔤', notes: [
    '"Since" takes a point in time; "for" takes a duration.',
    'He, she and it take "does not" + base verb.',
    'Synonym means similar; antonym means opposite.',
    'Spelling: "receive", "believe", "separate".',
    'Read the whole sentence before filling a blank.',
  ] },
]

const HI = {
  Maths: ['गणित', ['प्रतिशत = (भाग ÷ पूर्ण) × 100।', 'साधारण ब्याज = मूलधन × दर × समय ÷ 100।', 'चाल: किमी/घंटा × 5/18 = मीटर/सेकंड।', 'औसत = सभी मानों का योग ÷ मानों की संख्या।', 'a² + b² = (a + b)² − 2ab।']],
  Reasoning: ['तर्कशक्ति', ['संख्या श्रेणी: पहले अंतर देखें, फिर अनुपात और वर्ग।', 'कोडिंग: अक्षरों के स्थान की तुलना करें (A = 1 … Z = 26)।', 'दिशा: चित्र बनाएँ, फिर सबसे छोटी दूरी के लिए पाइथागोरस प्रमेय लगाएँ।', 'सादृश्य: विकल्प पढ़ने से पहले पहले जोड़े का संबंध पहचानें।', 'विषम चुनें: देखें कि तीन विकल्पों में क्या समानता है।']],
  'General Awareness': ['सामान्य जागरूकता', ['संविधान 26 नवंबर 1949 को अपनाया गया और 26 जनवरी 1950 को लागू हुआ।', 'बी. आर. अंबेडकर प्रारूप समिति के अध्यक्ष थे।', 'RBI की स्थापना 1935 में हुई; मुख्यालय मुंबई में है।', 'बिहार 1912 में अलग प्रांत बना; राजधानी पटना है।', 'मंगल को लाल ग्रह कहा जाता है।']],
  English: ['अंग्रेज़ी', ['"Since" के साथ समय-बिंदु आता है; "for" के साथ अवधि।', 'He, she और it के साथ "does not" + क्रिया का मूल रूप आता है।', 'Synonym का अर्थ समानार्थी; antonym का अर्थ विलोम।', 'वर्तनी: "receive", "believe", "separate"।', 'रिक्त स्थान भरने से पहले पूरा वाक्य पढ़ें।']],
}

export const MATERIAL = RAW.map((m) => ({ ...m, subjectHi: HI[m.subject][0], hi: HI[m.subject][1] }))
