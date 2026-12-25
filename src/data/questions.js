// Sample questions. `answer` is the index of the correct option.
const q = (id, subject, text, options, answer, explanation) =>
  ({ id, subject, text, options, answer, explanation })

import { HI } from './questions.hi.js'

const RAW = [
  q('m1', 'Maths', 'What is 15% of 240?', ['32', '36', '38', '40'], 1, '10% is 24 and 5% is 12, so 15% is 36.'),
  q('m2', 'Maths', 'A train covers 180 km in 3 hours. What is its speed in m/s?', ['16.67', '18', '20', '60'], 0, '60 km/h = 60 × 5/18 = 16.67 m/s.'),
  q('m3', 'Maths', 'Simple interest on ₹5,000 at 8% per year for 2 years is:', ['₹400', '₹600', '₹800', '₹832'], 2, 'SI = 5000 × 8 × 2 / 100 = 800.'),
  q('m4', 'Maths', 'The average of the first five even natural numbers is:', ['5', '6', '7', '8'], 1, '(2+4+6+8+10)/5 = 6.'),
  q('m5', 'Maths', 'If x + 1/x = 3, then x² + 1/x² equals:', ['7', '9', '11', '6'], 0, '(x + 1/x)² − 2 = 9 − 2 = 7.'),

  q('r1', 'Reasoning', 'Find the next number: 2, 6, 12, 20, 30, ?', ['36', '40', '42', '44'], 2, 'Differences are 4, 6, 8, 10, 12.'),
  q('r2', 'Reasoning', 'If CAT is coded as DBU, then DOG is coded as:', ['EPH', 'CNF', 'EPG', 'FQI'], 0, 'Each letter moves forward by one.'),
  q('r3', 'Reasoning', 'Pick the odd one out.', ['Square', 'Triangle', 'Cube', 'Rectangle'], 2, 'A cube is a solid; the others are flat shapes.'),
  q('r4', 'Reasoning', 'A man walks 3 km north, then 4 km east. How far is he from the start?', ['7 km', '5 km', '1 km', '12 km'], 1, '√(3² + 4²) = 5 km.'),
  q('r5', 'Reasoning', 'Doctor is to Hospital as Teacher is to:', ['Book', 'School', 'Student', 'Lesson'], 1, 'It is the place of work.'),

  q('g1', 'General Awareness', 'Who is known as the chief architect of the Indian Constitution?', ['Mahatma Gandhi', 'Jawaharlal Nehru', 'B. R. Ambedkar', 'Sardar Patel'], 2, 'Dr. Ambedkar chaired the Drafting Committee.'),
  q('g2', 'General Awareness', 'On which date did the Constitution of India come into force?', ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], 2, 'It was adopted in November 1949 and came into force on 26 January 1950.'),
  q('g3', 'General Awareness', 'Which planet is known as the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1, 'Iron oxide on its surface gives Mars its colour.'),
  q('g4', 'General Awareness', 'The headquarters of the Reserve Bank of India is in:', ['New Delhi', 'Kolkata', 'Chennai', 'Mumbai'], 3, 'RBI is headquartered in Mumbai.'),
  q('g5', 'General Awareness', 'Which gas do plants absorb during photosynthesis?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 2, 'Plants take in CO₂ and release oxygen.'),

  q('e1', 'English', 'Choose the synonym of "Abundant".', ['Scarce', 'Plentiful', 'Tiny', 'Rare'], 1, 'Abundant means available in large quantity.'),
  q('e2', 'English', 'Choose the antonym of "Expand".', ['Contract', 'Extend', 'Enlarge', 'Spread'], 0, 'To contract is to become smaller.'),
  q('e3', 'English', 'Fill in the blank: She has been working here ___ 2019.', ['for', 'since', 'from', 'by'], 1, '"Since" is used with a point in time.'),
  q('e4', 'English', 'Choose the correctly spelt word.', ['Recieve', 'Receive', 'Receeve', 'Receve'], 1, '"i before e, except after c."'),
  q('e5', 'English', 'Choose the correct sentence.', ['He do not know.', 'He does not knows.', 'He does not know.', 'He not know.'], 2, '"Does not" takes the base verb.'),
]

export const QUESTIONS = RAW.map((x) => ({ ...x, hi: HI[x.id] }))
