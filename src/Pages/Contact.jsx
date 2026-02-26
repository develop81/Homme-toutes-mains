import ButtonMailto from '../components/ButtonMailto.jsx'
import NumeroDeTelephone from '../components/NumeroDeTelephone.jsx'
import ContactCourriel from '../components/ContactCourriel.jsx'
import ContactButton from '../components/ContactButton.jsx'
import ButtonMail from '../components/ButtonMail.jsx'
import ContactsForm from '../components/ContactForm.jsx'
import ContactLink from '../components/ContactLink.jsx'    


export default function Contact() {
  return (

    // <Main>
      
      <div className='contact'>
        <h1>Develop 81</h1>
        <p>
          Tél : + 33 681850103
          <br /> En journée.
        </p>
        {/* <a href='mailto:bal650@orange.fr'>bal650@orange.fr</a> */}


        <div className='phone'>
          <NumeroDeTelephone />
        </div>

          <ContactCourriel />
       
          {/* <ContactsForm /> */}
    
      </div>
    // </Main>
  )
}


// {
  /* <div className='link'>
        <Link>
          <a>https://clinsdoeil.wixsite.com/scalzotto-massages</a>
        </Link>
      </div> */
// }

// {
  /* <div className='div-ul'>
        <ul className='ul-ul'>
          <li>SIRET: 93053305400019</li>
  
        </ul>
      </div> */
// }

// {
  /* <div className='mentionsLegales'>
        <h2>Mention légales</h2>
        <p>
          Nom commercial: Develop 81,
          Jack CAUSSÉ, Entrepreneur individuel, 2 rue du Pioch 81 230 Lacaune
          adresse courriel: bal650@orange.fr
          propriété intellectuelle des images et texte Jack CAUSSÉ.
          Nom de domaine et hébergement raison sociale: adresse: Téléphone:
        </p>
      </div> */
// }
