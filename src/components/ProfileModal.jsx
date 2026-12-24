import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar.jsx'
import { fileToAvatar, saveProfile, useProfile } from '../lib/profile.js'

export default function ProfileModal({ onClose }) {
  const saved = useProfile()
  const [name, setName] = useState(saved.name)
  const [photo, setPhoto] = useState(saved.photo)
  const [error, setError] = useState('')
  const input = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [onClose])

  const pick = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    try { setPhoto(await fileToAvatar(file)); setError('') } catch (err) { setError(err.message) }
  }
  const save = () => {
    try { saveProfile({ name: name.trim(), photo }); onClose() } catch { setError('Could not save in this browser. Try a smaller photo.') }
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Your profile" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3>Your profile</h3>
        <div className="profile-edit">
          <Avatar name={name} photo={photo} size={96} />
          <div>
            <button className="btn ghost" onClick={() => input.current.click()}>{photo ? 'Change photo' : 'Add photo'}</button>
            {photo && <button className="btn ghost" onClick={() => setPhoto('')}>Remove</button>}
            <input ref={input} type="file" accept="image/*" hidden onChange={pick} aria-label="Choose a photo" />
          </div>
        </div>
        <label className="field">Your name
          <input value={name} maxLength={30} placeholder="e.g. Rahul Kumar" onChange={(e) => setName(e.target.value)} />
        </label>
        {error && <p className="minus" role="alert">{error}</p>}
        <p className="muted small">Your name and photo stay in this browser. They are not uploaded anywhere.</p>
        <div className="q-actions">
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <span className="grow" />
          <button className="btn" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  )
}
