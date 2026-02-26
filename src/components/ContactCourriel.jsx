import {useRef} from 'react'
import emailjs from '@emailjs/browser'

export default function ContactCourriel() {
 
  const form = useRef()
  
  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        'service_02pmv2k',
        'template_z6oiym8',
        form.current,
        'FzY807v9Ebg2IIjW_'
      )
      .then(
        () => {
          alert('Message envoyé avec succès!')
          //   form.current.reset()
        },
        (error) => {
          console.error(error)
          alert('Une erreur est survenue. Veuillez réessayer.')
        }
      )
  }

  return (
    <div className='form-wrapper'>
      <span className='title'>Contact</span>

      <h2 className='subtitle'>Contactez-moi</h2>

      <div className='grid'>
        {/* <div className='form-contact'> */}
        <form ref={form} onSubmit={sendEmail} className='contact-form'>
          {/* <form className='form'> */}
          <div>
            <p className='nom'>
              <label htmlFor='user_name'>Nom</label>
            </p>
            <input
              id='user_name'
              type='text'
              name='user_name'
              // ref={ register({ required: true, minLength: 4, maxLength: 8 }) }
              required
              placeholder='Votre nom'
            />
          </div>
          <div className='courriel'>
            <p>
              {' '}
              <label htmlFor='user_email'>Courriel</label>
            </p>
            <input
              type='email'
              className='form-control'
              id='user_email'
              name='user_email'
              //   ref={ register({ required: true, pattern: /^\S+@\S+$/i }) }
              required
              placeholder='Votre adresse courriel'
            />
          </div>
          <div className='sujet'>
            <p>
              <label htmlFor='subject'>Sujet</label>
            </p>
            <input
              type='text'
              className='form-control'
              id='subject'
              name='subject'
              required
              placeholder='Objet du message'
            />
          </div>
          <div className='message'>
            <p>
              <label htmlFor='message'>Message</label>
            </p>
            <textarea
              type='text'
              // className='form-control'
              id='message'
              name='message'
              required
              placeholder='Votre message'></textarea>
          </div>

          <input type='submit' value='Envoyer le formulaire' />
        </form>
      </div>
    </div>
  )
}


 // const { isSubmitting } = formState
  // const onSubmit = async (data) => {
  //   await wait(2000)
  //     console.log(data)

  // console.log(formState)
  // console.log(error)
  // console.log(register)
  // console.log(handleSumit)
  // console.log(onSubmit)
  // const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  // console.log(wait)
  // console.log(data)
  // console.log(formState)
// import { useForm } from 'react-hook-form'
// import { data } from 'react-router-dom'
// const wait = function (duration = 1000) {
//     return new Promise((resolve) => {
//       setTimeout(resolve, duration)
//     })
//   }
// // ...existing code...
// import React, { useState } from 'react'
// import emailjs from '@emailjs/browser'
// import { useForm } from 'react-hook-form'

// const wait = function (duration = 1000) {
//     return new Promise((resolve) => {
//       setTimeout(resolve, duration)
//     })
//   }

// export default function ContactCourriel() {
//     const { register, handleSubmit, formState } = useForm()
//     const { errors, isSubmitting } = formState
//     const [status, setStatus] = useState(null)

//     const onSubmit = async (data) => {
//       await wait(2000) // utilisation de wait pour supprimer l'avertissement ESLint
//       try {
//         // Remplacer SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY par vos valeurs réelles (ne pas committer de secrets)
//         const resp = await emailjs.send('SERVICE_ID','TEMPLATE_ID', data, 'PUBLIC_KEY')
//         console.log('emailjs response', resp)
//         setStatus({ ok: true, message: 'Message envoyé.' })
//       } catch (error) {
//         console.error(error)
//         setStatus({ ok: false, message: 'Erreur lors de l\'envoi.' })
//       }
//     }

//     return (
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <input
//           {...register('name', { required: true })}
//           placeholder="Nom"
//         />
//         {errors.name && <span>Nom requis</span>}

//         <input
//           {...register('email', { required: true })}
//           placeholder="Courriel"
//         />
//         {errors.email && <span>Courriel requis</span>}

//         <textarea
//           {...register('message', { required: true })}
//           placeholder="Message"
//         />

//         <button type="submit" disabled={isSubmitting}>
//           {isSubmitting ? 'Envoi...' : 'Envoyer'}
//         </button>

//         {status && <div style={{ color: status.ok ? 'green' : 'red' }}>{status.message}</div>}
//       </form>
//     )
// }
