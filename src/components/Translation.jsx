import { useTranslation } from 'react-i18next'

export default function Translation() {
  const { t } = useTranslation()
  return (
      <div>
          <h1>{t('Welcome')}</h1>
          <p>{t('Hello', { name: 'John' })}</p>
          {/* <p>{t('UseTranslation')}</p> */}
      </div>
  )
}

