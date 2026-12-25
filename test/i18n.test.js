import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { HI } from '../src/i18n/hi.js'
import { translate, pair, lxText } from '../src/i18n/translate.js'
import { QUESTIONS } from '../src/data/questions.js'
import { MATERIAL } from '../src/data/material.js'
import { EXAMS, CATEGORIES, testsFor } from '../src/data/exams.js'
import { TIERS } from '../src/lib/analysis.js'

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? files(p) : /\.jsx?$/.test(f) ? [p] : []
  })
}

test('every literal t(...) key in the source has a Hindi translation', () => {
  const missing = []
  for (const f of files('src')) {
    if (f.includes('i18n/hi.js')) continue
    const src = readFileSync(f, 'utf8')
    for (const m of src.matchAll(/\bt\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) {
      const key = (m[1] ?? m[2]).replace(/\\'/g, "'")
      if (!(key in HI)) missing.push(`${f}: ${key}`)
    }
  }
  assert.deepEqual(missing, [])
})

test('names used through word()/kind() have Hindi forms', () => {
  const names = [
    ...CATEGORIES, 'All subjects', ...new Set(QUESTIONS.map((q) => q.subject)), ...TIERS.map((t) => t.name),
    ...new Set(EXAMS.flatMap(testsFor).map((t) => t.kind)), 'future officer', 'Yodha',
  ]
  assert.deepEqual(names.filter((n) => !(n in HI)), [])
})

test('placeholders match between English key and Hindi text', () => {
  const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',')
  const bad = Object.entries(HI).filter(([en, hi]) => vars(en) !== vars(hi)).map(([en]) => en)
  assert.deepEqual(bad, [])
})

test('every question has a Hindi version with four options and a solution', () => {
  for (const q of QUESTIONS) {
    assert.ok(q.hi?.text, q.id)
    assert.equal(q.hi.options.length, 4, q.id)
    assert.ok(q.hi.explanation, q.id)
  }
})

test('every revision-note subject has five Hindi notes', () => {
  for (const m of MATERIAL) {
    assert.ok(m.subjectHi, m.subject)
    assert.equal(m.hi.length, m.notes.length, m.subject)
  }
})

test('modes: English, Hindi, and both', () => {
  assert.equal(translate('en', 'Close'), 'Close')
  assert.equal(translate('hi', 'Close'), 'बंद करें')
  assert.equal(translate('both', 'Close'), 'बंद करें / Close')
  assert.equal(translate('hi', 'Keep going, {name}', { name: 'Ravi' }), 'लगे रहिए, Ravi')
  assert.equal(translate('both', 'SSC'.concat('')), 'SSC')
  assert.equal(translate('hi', 'Strengthen {subject}', { subject: pair('Maths') }), 'गणित मज़बूत करें')
  assert.equal(translate('both', 'Strengthen {subject}', { subject: pair('Maths') }), 'गणित मज़बूत करें / Strengthen Maths')
  assert.equal(lxText('hi', 'a'), 'a')
})
