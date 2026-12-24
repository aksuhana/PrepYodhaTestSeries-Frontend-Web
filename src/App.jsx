import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Exam from './pages/Exam.jsx'
import TakeTest from './pages/TakeTest.jsx'
import Result from './pages/Result.jsx'
import Practice from './pages/Practice.jsx'
import Notes from './pages/Notes.jsx'
import Calculator from './pages/Calculator.jsx'
import StudyTimer from './pages/StudyTimer.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  const { pathname } = useLocation()
  const inTest = pathname.startsWith('/test/')
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      {!inTest && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exam/:examId" element={<Exam />} />
        <Route path="/test/:testId" element={<TakeTest key={pathname} />} />
        <Route path="/result/:attemptId" element={<Result />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/timer" element={<StudyTimer />} />
        <Route path="*" element={<main className="container"><h2>Page not found</h2></main>} />
      </Routes>
    </>
  )
}
