// import {Link} from 'react-router-dom'
import Main from '../Layout/Main.jsx'
import ContactLink from '../components/ContactLink.jsx'

function MentionsLegales() {
  return (
    <Main>
      <div className='mentionsLegales'>
        <div className='mentions'>
          <h1>Mentions Légales</h1>

          <p>
            <strong>SIRET:</strong> 93053305400019
          </p>
          <p>
            <strong>Raison sociale:</strong> Entrepreneur individuel
          </p>
          <p>
            <strong>Nom commercial:</strong> Develop 81
          </p>
          <p>
            <strong>Développeur Web:</strong> Jack CAUSSÉ
          </p>
          <p>
            <strong>Email:</strong> bal650@orange.fr
          </p>
          <p>
            <strong>Nom de domaine:</strong> courriel@develop81.fr
          </p>
          <p>
            <strong>Adresse:</strong> 2 Rue du Pioch, 81230 Lacaune les Bains,
            France
          </p>
          <p>
            <strong>Numéro de téléphone:</strong> +33 6 81 85 01 03
          </p>
          <p>
            <strong>Hébergement:</strong> o2witch, CHEMIN DES PARDIAUX 63000
            CLERMONT FERRAND , France. SIRET: 51090980700032
          </p>
          <p>
            <strong>Propriété intellectuelle des images et textes:</strong> Jack
            CAUSSÉ
          </p>
          <p>
            {/* <strong>
              Lien vers la plateforme européenne de règlement en ligne des
              litiges (RLL):
              <a
                href='https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home2.show&lng=FR'
                target='_blank'
                rel='noopener noreferrer'>
                <button>Accéder à la plateforme RLL</button>
              </a>
            </strong> */}
          </p>
          <div className='Link'>
            <ContactLink />
          </div>
        </div>
      </div>
    </Main>
  )
}

export default MentionsLegales
