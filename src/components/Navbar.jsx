import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Avatar from './Avatar.jsx'
import ProfileModal from './ProfileModal.jsx'
import { LangSwitch, useLang } from '../i18n/LangContext.jsx'
import { openProfile, useProfile } from '../lib/profile.js'

export default function Navbar() {
  const profile = useProfile()
  const { t } = useLang()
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
        <nav aria-label={t('Main')}>
          <NavLink to="/" end>{t('Exams')}</NavLink>
          <NavLink to="/practice">{t('Practice')}</NavLink>
          <NavLink to="/dashboard">{t('Dashboard')}</NavLink>
        </nav>
        <LangSwitch />
        <button className="me" onClick={openProfile} aria-label={t('Edit your profile')}>
          <Avatar name={profile.name} photo={profile.photo} size={38} />
          <span className="me-text"><small>{profile.name ? t('Welcome back') : t('Guest')}</small><b>{profile.name || t('Add your name')}</b></span>
        </button>
      </div>
      {editing && <ProfileModal onClose={() => setEditing(false)} />}
    </header>
  )
}
