import {useState} from 'react'
import '../styles/scss/contactForm.scss'
const ContactForm = () => {
  // Déclaration des états pour le nom, l'email et le message
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  // Fonction pour gérer l'envoi du formulaire
  const handleSubmit = (e) => {
    e.preventDefault()

    // Vérification que les champs ne sont pas vides
    if (!name || !email || !subject || !message) {
      alert('Tous les champs sont requis')
      return
    }

    // Affichage d'un message de soumission (peut être remplacé par une requête API ou autre)
    setSubmitted(true)
    console.log('Formulaire soumis avec les données:', {name, email, subject, message})

    // Réinitialisation des champs après soumission
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
  }

  return (
    <div className='contact-form'>
      <h2>Contactez moi</h2>
      {submitted ? (
        <p>Merci de m&apos;avoir contactés. Je vous répond bientôt!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor='name'>Nom :</label>
            <input
              type='text'
              id='name'
              autoComplete='off'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor='email'>Email :</label>
            <input
              type='email'
              id='email'
              autoComplete='off'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor='subject'>Sujet :</label>
            <input
              type='text'
              id='subject'
              autoComplete='off'
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor='message'>Message :</label>
            <textarea
              id='message'
              value={message}
              autoComplete='off'
              onChange={(e) => setMessage(e.target.value)}
              required></textarea>
          </div>
          <button type='submit'>Envoyer</button>
        </form>
      )}
    </div>
  )
}

export default ContactForm

// function ContactForm() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     message: '',
//   })

//   const handleChange = (e) => {
//     setFormData({...formData, [e.target.name]: e.target.value})
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     // Ici, vous gérerez l'envoi du formulaire (ex: appel API)
//     console.log('Formulaire soumis:', formData)
//   }

//     return (
//       <div className='contactForm'>
//         <form onSubmit={handleSubmit}>
//           {/* <label htmlFor='name'>Nom:(4 to 8 characters)</label>
//           <input
//             // type='text'
//             id='name'
//             // name='name'
//             value={formData.name}
//             onChange={handleChange}
//             required
//           /> */}

//           <label htmlFor='email'>Email:&nbsp;</label>
//           <input
//             type='email'
//             id='email'
//             name='email'
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />

//           <label htmlFor='message'>Message:</label>
//           <textarea
//             id='message'
//             name='message'
//             value={formData.message}
//             onChange={handleChange}
//             required
//           />

//           <button type='submit'>Envoyer</button>
//         </form>
//       </div>
//     )
// }

// export default ContactForm
