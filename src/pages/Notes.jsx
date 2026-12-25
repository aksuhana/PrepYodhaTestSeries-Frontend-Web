import Material from '../components/Material.jsx'
import { useLang } from '../i18n/LangContext.jsx'

export default function Notes() {
  const { t } = useLang()
  return (
    <main className="container">
      <h2>{t('Preparation material')}</h2>
      <p className="muted">{t('Quick revision notes for the subjects most exams share.')}</p>
      <Material />
    </main>
  )
}
