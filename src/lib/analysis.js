// Pure functions behind the report: rank, quote, per-question outcomes and the "where to focus" advice.
import { pair, translate } from '../i18n/translate.js'

export const TIERS = [
  { min: 85, name: 'Yodha', hi: 'योद्धा', color: '#d97706', stars: 5 },
  { min: 65, name: 'Commander', hi: 'सेनापति', color: '#7c3aed', stars: 4 },
  { min: 45, name: 'Warrior', hi: 'वीर', color: '#2563eb', stars: 3 },
  { min: 25, name: 'Fighter', hi: 'सेनानी', color: '#0ca678', stars: 2 },
  { min: 0, name: 'Recruit', hi: 'रंगरूट', color: '#6b7280', stars: 1 },
]

// [English, Hindi] pairs.
const QUOTES = {
  Yodha: [
    ['Sharp, steady and ready. Now keep the edge.', 'तेज़, स्थिर और तैयार। अब इस धार को बनाए रखिए।'],
    ['This is exam-day form. Repeat it until it is a habit.', 'यह परीक्षा के दिन वाला प्रदर्शन है। इसे तब तक दोहराइए जब तक यह आदत न बन जाए।'],
    ['You earned this score. Next, make it consistent.', 'यह स्कोर आपने कमाया है। अब इसे लगातार बनाइए।'],
  ],
  Commander: [
    ['You lead most of the battle. A few details decide the rest.', 'आप अधिकतर मोर्चा संभाल रहे हैं। बाकी का फ़ैसला कुछ छोटी बातें करेंगी।'],
    ['Close to the top. Fix the small leaks and you are there.', 'शिखर के क़रीब हैं। छोटी चूकें सुधारिए, मंज़िल आपकी है।'],
    ['Strong paper. Your next gain is in the questions you skipped.', 'दमदार पेपर। आपका अगला फ़ायदा छोड़े गए प्रश्नों में है।'],
  ],
  Warrior: [
    ['Half the fight is won. Study the mistakes and win the rest.', 'आधी लड़ाई जीत ली है। ग़लतियाँ पढ़िए और बाक़ी भी जीतिए।'],
    ['You know the basics. Now sharpen speed and accuracy.', 'बुनियाद आपको आती है। अब गति और सटीकता को धार दीजिए।'],
    ['Good ground covered. Every revision from here pays double.', 'अच्छा सफ़र तय हुआ है। अब हर दोहराव दोगुना फल देगा।'],
  ],
  Fighter: [
    ['You showed up and fought. That is how rank begins.', 'आप मैदान में उतरे और लड़े। रैंक की शुरुआत ऐसे ही होती है।'],
    ['A start is a start. Read each solution and go again.', 'शुरुआत, शुरुआत होती है। हर हल पढ़िए और फिर कोशिश कीजिए।'],
    ['The gap is smaller than it looks. One topic at a time.', 'फ़ासला दिखने से कम है। एक-एक टॉपिक करके आगे बढ़िए।'],
  ],
  Recruit: [
    ['Every expert began here. Today you found what to learn.', 'हर विशेषज्ञ यहीं से शुरू हुआ था। आज आपने जाना कि क्या सीखना है।'],
    ['A low score is a map, not a verdict. Follow the focus plan.', 'कम स्कोर एक नक़्शा है, फ़ैसला नहीं। फ़ोकस प्लान का पालन कीजिए।'],
    ['Begin with the solutions below. Tomorrow’s test will feel different.', 'नीचे दिए हल पढ़ने से शुरुआत कीजिए। कल का टेस्ट अलग लगेगा।'],
  ],
}

export const scorePct = (r) => (r.maxScore ? Math.max(0, Math.round((r.score / r.maxScore) * 100)) : 0)
export const tierFor = (pct) => TIERS.find((t) => pct >= t.min)

export function nextTier(pct) {
  const i = TIERS.indexOf(tierFor(pct))
  return i > 0 ? { ...TIERS[i - 1], needed: TIERS[i - 1].min - pct } : null
}

// Returns { en, hi } so the page can show either language.
export function pickQuote(tierName, seed) {
  const list = QUOTES[tierName]
  const n = [...String(seed)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  const [en, hi] = list[n % list.length]
  return { en, hi }
}

export function outcomes(questions, answers, times = {}) {
  return questions.map((q, i) => {
    const picked = answers[q.id]
    return {
      q, i, picked,
      status: picked === undefined ? 'skipped' : picked === q.answer ? 'correct' : 'wrong',
      time: times?.[q.id],
    }
  })
}

const LEVEL = { high: 0, medium: 1, good: 2 }
const round2 = (n) => Math.round(n * 100) / 100

// "2.5 marks" as an {en, hi} pair, usable inside any translated sentence.
function marksPair(n) {
  const v = round2(n)
  const key = v === 1 ? '{n} mark' : '{n} marks'
  return { en: translate('en', key, { n: v }), hi: translate('hi', key, { n: v }) }
}

const english = (key, vars) => translate('en', key, vars)

// `t` turns a sentence template into text in the reader's language (defaults to English).
export function focusPlan(test, attempt, t = english) {
  const { exam } = test
  const r = attempt.result
  const rows = outcomes(test.questions, attempt.answers, attempt.times)
  const plan = []

  const subjects = Object.entries(r.subjects).map(([name, s]) => ({ name, ...s, rate: s.total ? s.correct / s.total : 0 }))
  const weakest = [...subjects].sort((a, b) => a.rate - b.rate)[0]
  const strongest = [...subjects].sort((a, b) => b.rate - a.rate)[0]
  if (weakest && weakest.rate < 0.6) {
    const subject = pair(weakest.name)
    plan.push({
      level: weakest.rate < 0.4 ? 'high' : 'medium', icon: '🎯', title: t('Strengthen {subject}', { subject }),
      text: weakest.correct + weakest.wrong === 0
        ? t('You did not attempt any of the {n} questions here. Start with the easiest ones.', { n: weakest.total })
        : t('Only {c} of {n} correct. This is your biggest chance to gain marks.', { c: weakest.correct, n: weakest.total }),
      action: { label: t('Practise {subject}', { subject }), to: `/practice?subject=${encodeURIComponent(weakest.name)}` },
    })
  }
  if (strongest && strongest.rate >= 0.8 && strongest.name !== weakest?.name) {
    plan.push({
      level: 'good', icon: '💪', title: t('{subject} is your strength', { subject: pair(strongest.name) }),
      text: t('{c} of {n} correct. Keep revising it lightly and protect these marks.', { c: strongest.correct, n: strongest.total }),
    })
  }

  if (r.wrong > 0 && exam.negative > 0) {
    const breakEven = Math.round((exam.negative / (exam.marks + exam.negative)) * 100)
    const lost = marksPair(r.wrong * exam.negative)
    plan.push({
      level: r.wrong * exam.negative >= exam.marks ? 'high' : 'medium', icon: '⚠️', title: t('Wrong answers cost marks'),
      text: r.wrong === 1
        ? t('1 wrong answer took away {marks}. Guess only when you are at least {p}% sure.', { marks: lost, p: breakEven })
        : t('{n} wrong answers took away {marks}. Guess only when you are at least {p}% sure.', { n: r.wrong, marks: lost, p: breakEven }),
    })
  }
  if (r.skipped > 0) {
    const worth = marksPair(r.skipped * exam.marks)
    plan.push({
      level: exam.negative === 0 ? 'high' : 'medium', icon: '⏭️',
      title: r.skipped === 1 ? t('1 question skipped') : t('{n} questions skipped', { n: r.skipped }),
      text: exam.negative === 0
        ? t('There is no penalty here, so attempt everything. Up to {marks} were left behind.', { marks: worth })
        : t('Up to {marks} were left behind. Come back to skipped questions and remove two options before deciding.', { marks: worth }),
    })
  }

  if (rows.some((x) => x.time !== undefined)) {
    const timed = rows.filter((x) => x.time !== undefined)
    const avg = timed.reduce((sum, x) => sum + x.time, 0) / timed.length
    const slowWrong = timed.filter((x) => x.status === 'wrong' && x.time > avg * 1.5)
    const rushed = timed.filter((x) => x.status === 'wrong' && x.time < Math.min(15, avg * 0.5))
    if (slowWrong.length) {
      plan.push({ level: 'medium', icon: '🐢', title: t('Time spent, marks lost'), text: t('{list} took longer than average and were still wrong. In the exam, mark such questions and return later.', { list: slowWrong.map((x) => `Q${x.i + 1}`).join(', ') }) })
    }
    if (rushed.length) {
      plan.push({ level: 'medium', icon: '⚡', title: t('Rushed answers'), text: t('{list} were answered very quickly and missed. Read every option before choosing.', { list: rushed.map((x) => `Q${x.i + 1}`).join(', ') }) })
    }
  }
  const allowed = test.minutes * 60
  if (r.skipped > 0 && attempt.seconds < allowed * 0.6) {
    plan.push({
      level: 'medium', icon: '⏳', title: t('You finished early'),
      text: attempt.seconds < 90
        ? t('You used {n} seconds of {total} minutes while skipping questions. Use the spare time to attempt them.', { n: attempt.seconds, total: test.minutes })
        : t('You used {n} minutes of {total} minutes while skipping questions. Use the spare time to attempt them.', { n: Math.round(attempt.seconds / 60), total: test.minutes }),
    })
  }

  if (!plan.length || (r.wrong === 0 && r.skipped === 0)) {
    plan.push({ level: 'good', icon: '🏆', title: t('Clean paper'), text: t('No wrong answers and nothing skipped. Try a harder test next.') })
  }
  return plan.sort((a, b) => LEVEL[a.level] - LEVEL[b.level])
}

export function marksLedger(test, result) {
  const { marks, negative } = test.exam
  return {
    earned: result.correct * marks,
    penalty: round2(result.wrong * negative),
    left: result.skipped * marks,
    wrongPotential: result.wrong * marks,
  }
}
