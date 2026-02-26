// import Main from '../Layout/Main.jsx'
import { Link } from 'react-router-dom'
// import {useContext} from 'react'

// // import { Sun, Moon } from 'lucide-react'
// import { ThemeContext } from '../context'
// import'../styles/base/_main.scss'
// // import { useContext } from 'react'

// // import { ThemeSwitcher } from '../components/theme-switcher'
// function Accueil() {
//    const {theme, setTheme} = useContext(ThemeContext)

//   return (
//     <Main>
//       <div className='acceuil'>
//         <div className={theme}>
//           <header />
//           {/* <div className={`background ${theme}`} /> */}
//           <div className='background flex'>
//             <h1 className='text'>hello world</h1>

//             <button
//               onClick={() => useContext(theme === 'light' ? `dark` : 'light')}>
//               Switch Theme
//             </button>
//           </div>
//         </div>

//         <div className='text'>
//           <h1>Develop 81</h1>
//           <h3>Création de site web,</h3>
//           <p>Vous propose</p>
//           <p>de créer</p>
//           <p>la page vitrine de votre activité!</p>
//           <p> avec les outils</p>
//           <p>
//             <span className='react'>React</span>,{' '}
//             <span className='html'>Html</span>,<span className='css'>Css</span>,
//             <span className='scss'>Scss</span>,{' '}
//             <span className='javaScript'>JavaScript</span>.
//           </p>

//           <p>Le site web que vous souhaitez!</p>
//           <p>
//             Vous avez déjà une maquette ou pas. Vous pouvez ajouter vos photos,
//             vos couleurs, vos idées... ou bien on les fabriquent.
//           </p>
//           <p>
//             Je vous propose aussi l&apos;installation de logiciel, de
//             l&apos;aide et du dépannage informatique.
//           </p>
//           <p>
//             Si vous avez des difficultées, je peux vous aider à rédiger vos
//             documents administratifs ou autres...
//           </p>
//           <p>
//             Suivant la situation et la demande, je peux me déplacer à domicile.
//             De toute façon un devis est établi avant toute intervention de plus
//             de vingt cinq euro.
//           </p>

//           <div className='contactLink'>
//             <Link to='/contact'>
//               <p>
//                 Contactez <br />
//                 moi
//               </p>
//             </Link>
//           </div>

//           <span className='material-symbols-outlined'>search, face, home</span>

//           {/* <ContactLink /> */}
//         </div>
//       </div>
//     </Main>
//   )
// }

// export default Accueil

// import background from '../assets/background.jpg'
import ContactLink from '../components/ContactLink.jsx'
import Main from '../Layout/Main.jsx'

function Accueil() {
  return (
    <Main>
      <div className='acceuil'>
        {/* <img className='background' src={background} alt='background' /> */}

        <div className='text'>
          <h1>Develop 81</h1>
          <h2>Activités multiservice, homme toutes mains, factotum,</h2>
          <p>
            Vous propose ses services divers et variées, bricolage, jardinage,
            ammener vos encombrants et déchets vert en déchetterie, brancher
            votre bouteille, de gaz, changer votre ampoule, et tout ces petits
            travaux qui vous embête afin de vous faciliter les choses.
          </p>
          <p>
            Je suis disponible pour tous types d'interventions, dans le cadre de
            mes compétences. Suivant la situation et la demande, je me déplace à
            votre domicile sur rendez-vous.
            {/* De toute façon un devis est établi avant
            toute intervention de plus de vingt cinq euro. */}
          </p>
          <p>
            Une facture électronique vous sera envoyée par mail après chaque
            intervention. De même qu'un devis sera établi avant toute
            intervention si vous le souhaitez. Le paiement sera effectué à la
            fin de la prestation.
          </p>

          <ContactLink />

          <span className='material-symbols-outlined'>search, face, home</span>

          {/* <ContactLink /> */}
        </div>
      </div>
    </Main>
  )
}

export default Accueil


// import { useMediaQuery } from "../hooks/mq.hook";

// function App() {
//     const isMobile = useMediaQuery("(max-width: 768px)");

//     return (
//         <div>
//             {isMobile ? <h1>"Mobile"</h1> : <h1>"Desktop"</h1>}
//         </div>
//     )
// }

// export default App;