import {useTranslation} from 'react-i18next'
export default function ButttonTranslation() {
  const {i118n} = useTranslation()

  const changeLanguage = (language) => {
    i118n.changeLanguage(language)
  }
  
  return (
    <div>
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('fr')}>Français</button>
      <button onClick={() => changeLanguage('oc')}>Occitan</button>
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
      <button onClick={() => changeLanguage('ms-MY')}>Bahasa Melayu</button>
      <button onClick={() => changeLanguage('sv-SE')}>Svenska</button>
      <button onClick={() => changeLanguage('nl-NL')}>Nederlands</button>
      <button onClick={() => changeLanguage('pl-PL')}>Polski</button>
      <button onClick={() => changeLanguage('fi-FI')}>Suomi</button>
      <button onClick={() => changeLanguage('da-DK')}>Dansk</button>
      <button onClick={() => changeLanguage('nb-NO')}>Norsk Bokmål</button>
      <button onClick={() => changeLanguage('no-NO')}>Norsk</button>
      <button onClick={() => changeLanguage('sk-SK')}>Slovenčina</button>
      <button onClick={() => changeLanguage('hu-HU')}>Magyar</button>
      <button onClick={() => changeLanguage('ca-ES')}>Català</button>
      <button onClick={() => changeLanguage('gl-ES')}>Galego</button>
      <button onClick={() => changeLanguage('eu-ES')}>Euskara</button>
      <button onClick={() => changeLanguage('pt-PT')}>Português</button>
      <button onClick={() => changeLanguage('cy-GB')}>Cymraeg</button>
      <button onClick={() => changeLanguage('gd-GB')}>Gàidhlig</button>
      <button onClick={() => changeLanguage('kw-GB')}>Gaelg</button>
      <button onClick={() => changeLanguage('fo-FO')}>Føroyskt</button>
      <button onClick={() => changeLanguage('nn-NO')}>Nynorsk</button>
      <button onClick={() => changeLanguage('is-IS')}>Íslenska</button>
      <button onClick={() => changeLanguage('sq-AL')}>Shqip</button>
      <button onClick={() => changeLanguage('mt-MT')}>Malti</button>
      <button onClick={() => changeLanguage('hr-HR')}>Hrvatski</button>
      <button onClick={() => changeLanguage('sr-RS')}>Српски</button>
      <button onClick={() => changeLanguage('lt-LT')}>Lietuvių</button>
      <button onClick={() => changeLanguage('lv-LV')}>Latviešu</button>
      <button onClick={() => changeLanguage('et-EE')}>Eesti</button>
      <button onClick={() => changeLanguage('sl-SI')}>Slovenščina</button>
      <button onClick={() => changeLanguage('hr-HR')}>Hrvatski</button>
      <button onClick={() => changeLanguage('cs-CZ')}>Čeština</button>
      <button onClick={() => changeLanguage('el-GR')}>Ελληνικά</button>
      <button onClick={() => changeLanguage('bg-BG')}>Български</button>
      <button onClick={() => changeLanguage('ro-RO')}>Română</button>
      <button onClick={() => changeLanguage('uk-UA')}>Українська</button>
      <button onClick={() => changeLanguage('sr-RS')}>Српски</button>
      <button onClick={() => changeLanguage('mk-MK')}>Македонски</button>
      <button onClick={() => changeLanguage('bs-BA')}>Bosanski</button>
      <button onClick={() => changeLanguage('af-ZA')}>Afrikaans</button>
      <button onClick={() => changeLanguage('sw-KE')}>Kiswahili</button>
      <button onClick={() => changeLanguage('fa-IR')}>فارسی</button>
      <button onClick={() => changeLanguage('he-IL')}>עברית</button>
      <button onClick={() => changeLanguage('hi-IN')}>हिन्दी</button>
      <button onClick={() => changeLanguage('bn-BD')}>বাংলা</button>
      <button onClick={() => changeLanguage('ta-IN')}>தமிழ்</button>
      <button onClick={() => changeLanguage('te-IN')}>తెలుగు</button>
      <button onClick={() => changeLanguage('kn-IN')}>ಕನ್ನಡ</button>
      <button onClick={() => changeLanguage('ml-IN')}>മലയാളം</button>
      <button onClick={() => changeLanguage('mr-IN')}>मराठी</button>
      <button onClick={() => changeLanguage('ur-PK')}>اردو</button>
      <button onClick={() => changeLanguage('gu-IN')}>ગુજરાતી</button>
      <button onClick={() => changeLanguage('vi-VN')}>Tiếng Việt</button>
      <button onClick={() => changeLanguage('id-ID')}>Bahasa Indonesia</button>
      <button onClick={() => changeLanguage('th-TH')}>ไทย</button>
      <button onClick={() => changeLanguage('fil-PH')}>Filipino</button>
      <button onClick={() => changeLanguage('my-MM')}>မြန်မာဘာသာ</button>
      <button onClick={() => changeLanguage('km-KH')}>ភាសាខ្មែរ</button>
      <button onClick={() => changeLanguage('lo-LA')}>ພາສາລາວ</button>
      <button onClick={() => changeLanguage('ne-NP')}>नेपाली</button>
      <button onClick={() => changeLanguage('pa-IN')}>ਪੰਜਾਬੀ</button>
      <button onClick={() => changeLanguage('kn-IN')}>ಕನ್ನಡ</button>
      <button onClick={() => changeLanguage('sa-IN')}>संस्कृतम्</button>
      <button onClick={() => changeLanguage('as-IN')}>অসমীয়া</button>
      <button onClick={() => changeLanguage('mni-IN')}>मणिपुरी</button>
      <button onClick={() => changeLanguage('brx-IN')}>बड़ो</button>
      <button onClick={() => changeLanguage('si-LK')}>සිංහල</button>
      <button onClick={() => changeLanguage('am-ET')}>አማርኛ</button>
      <button onClick={() => changeLanguage('gu-IN')}>ગુજરાતી</button>
      <button onClick={() => changeLanguage('yo-NG')}>Yorùbá</button>
      <button onClick={() => changeLanguage('ig-NG')}>Igbo</button>
      <button onClick={() => changeLanguage('lg-UG')}>Luganda</button>
      <button onClick={() => changeLanguage('zu-ZA')}>isiZulu</button>
      <button onClick={() => changeLanguage('xh-ZA')}>isiXhosa</button>
      <button onClick={() => changeLanguage('ss-ZA')}>SiSwati</button>
      <button onClick={() => changeLanguage('st-ZA')}>Sesotho</button>
      <button onClick={() => changeLanguage('ts-ZA')}>Xitsonga</button>
      <button onClick={() => changeLanguage('tn-BW')}>Setswana</button>
      <button onClick={() => changeLanguage('ha-NE')}>Hausa</button>
      <button onClick={() => changeLanguage('lb-LU')}>Lëtzebuergesch</button>
      <button onClick={() => changeLanguage('ga-IE')}>Gaeilge</button>
      <button onClick={() => changeLanguage('rw-RW')}>Kinyarwanda</button>
      <button onClick={() => changeLanguage('tg-TJ')}>Тоҷикӣ</button>
      <button onClick={() => changeLanguage('uz-UZ')}>Oʻzbekcha</button>
      <button onClick={() => changeLanguage('ky-KG')}>Кыргызча</button>
      <button onClick={() => changeLanguage('tk-TM')}>Türkmençe</button>
      <button onClick={() => changeLanguage('kk-KZ')}>Қазақша</button>
      <button onClick={() => changeLanguage('mn-MN')}>Монгол</button>
      <button onClick={() => changeLanguage('ne-NP')}>नेपाली</button>
      <button onClick={() => changeLanguage('ps-AF')}>پښتو</button>
      <button onClick={() => changeLanguage('sd-PK')}>سنڌي</button>
      <button onClick={() => changeLanguage('ks-IN')}>कश्मीरी</button>
      <button onClick={() => changeLanguage('bh-BD')}>
        বিষ্ণুপ্রিয়া মণিপুরি
      </button>
      <button onClick={() => changeLanguage('jv-ID')}>Basa Jawa</button>
      <button onClick={() => changeLanguage('lt-LT')}>Lietuvių</button>
      <button onClick={() => changeLanguage('lv-LV')}>Latviešu</button>
      <button onClick={() => changeLanguage('et-EE')}>Eesti</button>
      <button onClick={() => changeLanguage('sl-SI')}>Slovenščina</button>
      <button onClick={() => changeLanguage('hr-HR')}>Hrvatski</button>
      <button onClick={() => changeLanguage('mk-MK')}>Македонски</button>
      <button onClick={() => changeLanguage('sq-AL')}>Shqip</button>
      <button onClick={() => changeLanguage('bs-BA')}>Bosanski</button>
      <button onClick={() => changeLanguage('af-ZA')}>Afrikaans</button>
      <button onClick={() => changeLanguage('sw-KE')}>Kiswahili</button>
      <button onClick={() => changeLanguage('rw-RW')}>Kinyarwanda</button>
      <button onClick={() => changeLanguage('tg-TJ')}>Тоҷикӣ</button>
      <button onClick={() => changeLanguage('uz-UZ')}>Oʻzbekcha</button>
      <button onClick={() => changeLanguage('ky-KG')}>Kyrgyz</button>
      <button onClick={() => changeLanguage('tk-TM')}>Turkmen</button>
      <button onClick={() => changeLanguage('kk-KZ')}>Қазақша</button>
      <button onClick={() => changeLanguage('mn-MN')}>Монгол</button>
      <button onClick={() => changeLanguage('ps-AF')}>پښتو</button>
      <button onClick={() => changeLanguage('jv-ID')}>Basa Jawa</button>
      <button onClick={() => changeLanguage('fa-IR')}>فارسی</button>
      <button onClick={() => changeLanguage('he-IL')}>עברית</button>
      <button onClick={() => changeLanguage('hi-IN')}>हिन्दी</button>
      <button onClick={() => changeLanguage('bn-BD')}>বাংলা</button>
      <button onClick={() => changeLanguage('ta-IN')}>தமிழ்</button>
      <button onClick={() => changeLanguage('te-IN')}>తెలుగు</button>
      <button onClick={() => changeLanguage('kn-IN')}>ಕನ್ನಡ</button>
      <button onClick={() => changeLanguage('ml-IN')}>മലയാളം</button>
      <button onClick={() => changeLanguage('fa-IR')}>فارسی</button>
      <button onClick={() => changeLanguage('he-IL')}>עברית</button>
      <button onClick={() => changeLanguage('hi-IN')}>हिन्दी</button>
      <button onClick={() => changeLanguage('bn-BD')}>বাংলা</button>
      <button onClick={() => changeLanguage('ta-IN')}>தமிழ்</button>
      <button onClick={() => changeLanguage('te-IN')}>తెలుగు</button>
      <button onClick={() => changeLanguage('kn-IN')}>ಕನ್ನಡ</button>
      <button onClick={() => changeLanguage('ml-IN')}>മലയാളം</button>
      <button onClick={() => changeLanguage('mr-IN')}>मराठी</button>
      <button onClick={() => changeLanguage('ur-PK')}>اردو</button>
      <button onClick={() => changeLanguage('gu-IN')}>ગુજરાતી</button>
      <button onClick={() => changeLanguage('ml-IN')}>മലയാളം</button>
      <button onClick={() => changeLanguage('mr-IN')}>मराठी</button>
      <button onClick={() => changeLanguage('ur-PK')}>اردو</button>
      <button onClick={() => changeLanguage('gu-IN')}>ગુજરાતી</button>
      <button onClick={() => changeLanguage('vi-VN')}>Tiếng Việt</button>
      <button onClick={() => changeLanguage('id-ID')}>Bahasa Indonesia</button>
      <button onClick={() => changeLanguage('th-TH')}>ไทย</button>
      <button onClick={() => changeLanguage('fil-PH')}>Filipino</button>
      <button onClick={() => changeLanguage('my-MM')}>မြန်မာဘာသာ</button>
      <button onClick={() => changeLanguage('km-KH')}>ភាសាខ្មែរ</button>
      <button onClick={() => changeLanguage('lo-LA')}>ພາສາລາວ</button>
      <button onClick={() => changeLanguage('ne-NP')}>नेपाली</button>
      <button onClick={() => changeLanguage('pa-IN')}>ਪੰਜਾਬੀ</button>
      <button onClick={() => changeLanguage('kn-IN')}>ಕನ್ನಡ</button>
      <button onClick={() => changeLanguage('sa-IN')}>संस्कृतम्</button>
      <button onClick={() => changeLanguage('as-IN')}>অসমীয়া</button>
      <button onClick={() => changeLanguage('mni-IN')}>मणिपुरी</button>
      <button onClick={() => changeLanguage('brx-IN')}>बड़ो</button>
      <button onClick={() => changeLanguage('si-LK')}>සිංහල</button>
      <button onClick={() => changeLanguage('am-ET')}>አማርኛ</button>
      <button onClick={() => changeLanguage('gu-IN')}>ગુજરાતી</button>
      <button onClick={() => changeLanguage('yo-NG')}>Yorùbá</button>
      <button onClick={() => changeLanguage('ig-NG')}>Igbo</button>
      <button onClick={() => changeLanguage('lg-UG')}>Luganda</button>
      <button onClick={() => changeLanguage('zu-ZA')}>isiZulu</button>
      <button onClick={() => changeLanguage('xh-ZA')}>isiXhosa</button>
      <button onClick={() => changeLanguage('ss-ZA')}>SiSwati</button>
      <button onClick={() => changeLanguage('st-ZA')}>Sesotho</button>
      <button onClick={() => changeLanguage('ts-ZA')}>Xitsonga</button>
      <button onClick={() => changeLanguage('tn-BW')}>Setswana</button>
      <button onClick={() => changeLanguage('ha-NE')}>Hausa</button>
      <button onClick={() => changeLanguage('lb-LU')}>Lëtzebuergesch</button>
      <button onClick={() => changeLanguage('ga-IE')}>Gaeilge</button>
    </div>
  )
}
