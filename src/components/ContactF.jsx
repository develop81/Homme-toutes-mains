import {useState} from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Ici, vous gérerez l'envoi du formulaire (ex: appel API)
    console.log('Formulaire soumis:', formData)
  }

  return (
    <div className='contactForm'>
      <form onSubmit={handleSubmit}>
        <label htmlFor='name'>Nom:(4 to 8 characters)</label>
          <input
            type='text'
            id='name'
            name='name'
            value={formData.name}
            onChange={handleChange}
            required
          />

        <label htmlFor='email'>Email:&nbsp;</label>
        <input
          type='email'
          id='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor='message'>Message:</label>
        <textarea
          id='message'
          name='message'
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type='submit'>Envoyer</button>
      </form>
    </div>
  )
}

export default ContactForm
