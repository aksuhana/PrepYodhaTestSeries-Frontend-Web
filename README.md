# PrepYodha

Mock test series for government and other exams. React + Vite, frontend only.

## Run
    npm install
    npm run dev     # http://localhost:5173
    npm test
    npm run build

## Layout
- `src/data/` exams and sample questions
- `src/pages/` Home, Exam, TakeTest, Result, Dashboard
- `src/lib/score.js` scoring with negative marking
- `src/lib/storage.js` localStorage (to be replaced by the backend API)
