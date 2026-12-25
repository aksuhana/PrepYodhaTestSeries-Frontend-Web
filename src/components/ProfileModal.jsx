import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar.jsx'
import { useLang } from '../i18n/LangContext.jsx'
import { fileToAvatar, saveProfile, useProfile } from '../lib/profile.js'

export default function ProfileModal({ onClose }) {
  const saved = useProfile()
  const { t } = useLang()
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
    <div className="modal" role="dialog" aria-modal="true" aria-label={t('Your profile')} onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3>{t('Your profile')}</h3>
        <div className="profile-edit">
          <Avatar name={name} photo={photo} size={96} />
          <div>
            <button className="btn ghost" onClick={() => input.current.click()}>{photo ? t('Change photo') : t('Add photo')}</button>
            {photo && <button className="btn ghost" onClick={() => setPhoto('')}>{t('Remove')}</button>}
            <input ref={input} type="file" accept="image/*" hidden onChange={pick} aria-label={t('Choose a photo')} />
          </div>
        </div>
        <label className="field">{t('Your name')}
          <input value={name} maxLength={30} placeholder={t('e.g. Rahul Kumar')} onChange={(e) => setName(e.target.value)} />
        </label>
        {error && <p className="minus" role="alert">{t(error)}</p>}
        <p className="muted small">{t('Your name and photo stay in this browser. They are not uploaded anywhere.')}</p>
        <div className="q-actions">
          <button className="btn ghost" onClick={onClose}>{t('Cancel')}</button>
          <span className="grow" />
          <button className="btn" onClick={save}>{t('Save')}</button>
        </div>
      </div>
    </div>
  )
}
