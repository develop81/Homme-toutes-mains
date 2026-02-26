import {useTranslation} from 'react-i18next'
export default function LanguageTranslation() {
  const {i18n} = useTranslation()

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
  }

  return (
    <>
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('oc')}>Occitan</button>
      <button onClick={() => changeLanguage('fr')}>Français</button>
      <button onClick={() => changeLanguage('es')}>Español</button>
      <button onClick={() => changeLanguage('de')}>Deutsch</button>
      <button onClick={() => changeLanguage('it')}>Italiano</button>
      <button onClick={() => changeLanguage('pt-BR')}>
        Português do Brasil
      </button>
      <button onClick={() => changeLanguage('ru')}>Русский</button>
      <button onClick={() => changeLanguage('zh-CN')}>简体中文</button>
      <button onClick={() => changeLanguage('ja')}>日本語</button>
      <button onClick={() => changeLanguage('ko')}>한국어</button>
      <button onClick={() => changeLanguage('ar')}>العربية</button>
      <button onClick={() => changeLanguage('tr')}>Türkçe</button>
      <button onClick={() => changeLanguage('sv-SE')}>Svenska</button>
      <button onClick={() => changeLanguage('nl-NL')}>Nederlands</button>
      <button onClick={() => changeLanguage('pl-PL')}>Polski</button>
      <button onClick={() => changeLanguage('fi-FI')}>Suomi</button>
      <button onClick={() => changeLanguage('da-DK')}>Dansk</button>
      <button onClick={() => changeLanguage('no-NO')}>Norsk</button>
      <button onClick={() => changeLanguage('hu-HU')}>Magyar</button>
      <button onClick={() => changeLanguage('cs-CZ')}>Čeština</button>
      <button onClick={() => changeLanguage('el-GR')}>Ελληνικά</button>
      <button onClick={() => changeLanguage('bg-BG')}>Български</button>
      <button onClick={() => changeLanguage('ro-RO')}>Română</button>
      <button onClick={() => changeLanguage('uk-UA')}>Українська</button>
      <button onClick={() => changeLanguage('sr-RS')}>Српски</button>
    </>
  )
}
