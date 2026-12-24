import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Avatar from './Avatar.jsx'
import ProfileModal from './ProfileModal.jsx'
import { openProfile, useProfile } from '../lib/profile.js'

export default function Navbar() {
  const profile = useProfile()
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const open = () => setEditing(true)
    window.addEventListener('py:edit-profile', open)
    return () => { window.removeEventListener('py:edit-profile', open) }
  }, [])

  return (
    <header className="nav-wrap">
      <div className="nav-pill">
        <Link to="/" className="logo">⚔️<b>Prep<span>Yodha</span></b></Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Exams</NavLink>
          <NavLink to="/practice">Practice</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
        <button className="me" onClick={openProfile} aria-label="Edit your profile">
          <Avatar name={profile.name} photo={profile.photo} size={38} />
          <span className="me-text"><small>{profile.name ? 'Welcome back' : 'Guest'}</small><b>{profile.name || 'Add your name'}</b></span>
        </button>
      </div>
      {editing && <ProfileModal onClose={() => setEditing(false)} />}
    </header>
  )
}
