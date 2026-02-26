import {useForm} from 'react-hook-form'
import {useState} from 'react'
import emailjs from '@emailjs/browser'
import styles from '../styles/scss/formHook.module.scss'
// import styles from '../styles/index.scss/'
export default function FormHook() {
  const [result, setResult] = useState('')
  const [success, setSuccess] = useState(true)

  const {
    register,
    handleSubmit,
    getValues,
    formState: {errors},
  } = useForm({
    defaultValues: {
      nom: '',
      objet: '',
      email: '',
      message: '',
    },
  })

  const sendMail = () => {
    const values = getValues()

    const templateParams = {
      name: values.nom,
      subject: values.objet,
      email: values.email,
      message: values.message,
    }

    emailjs
      .send(
        'service_02pmv2k',
        // service_id
        'template_z6oiym8',
        // /template_id
        templateParams,
        'FzY807v9Ebg2IIjW_'
        //User Public Key
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text)
          setResult('Message envoyé avec succés.')
          setSuccess(true)
        },
        (error) => {
          console.log('FAILED...', error)
          setResult('Problème message non envoyé...')
          setSuccess(false)
        }
      )
  }
  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit(sendMail)}>
        <label htmlFor='name'>Nom</label>
        <input
          type='text'
          {...register('nom', {required: true, maxLength: 20})}
        />
        {errors.nom && <p>Ce champ est requis</p>}
        <label htmlFor='objet'>Objet</label>
        <input
          type='text'
          {...register('objet', {required: true, maxLength: 20})}
        />
        {errors.objet && <p>Ce champ est requis</p>}
        <label>Courriel</label>
        <input
          type='email'
          {...register('email', {
            required: true,
            pattern: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/i,
          })}
        />
        {errors.email && <p>Ce champ est requis</p>}

        <label>Message</label>
        <textarea
          type='text'
          {...register('message', {required: true, maxLength: 2000})}
        />
        {errors.message && <p>Ce champ est requis</p>}
        <input type='submit' value='Envoyer' />
      </form>
      {result && (
        <div
          className={`alert ${success ? 'alert-success' : 'alert-danger'}`}
          role='alert'>
          {result}
        </div>
      )}
    </>
  )
}

{
  /* // // import {useState} from 'react'
// // import { useForm } from 'react-hook-form'
// import {useRef} from 'react'
// import emailjs from '@emailjs/browser'
// import styles from

// export default function Formulaire() 

//   const form = useRef()

//   const sendEmail = (e) => { */
}
//     e.preventDefault()

//     emailjs
//       .sendForm('service_02pmv2k', 'template_z6oiym8', form.current, {
//         publicKey: 'FzY807v9Ebg2IIjW_',
//       })
//       .then(
//         () => {
//           console.log('Message envoyé avec succés!')
//         },
//         (error) => {
//           console.log('Problème...', error.text)
//         }
//       )
//   }

//   return (
//     <form ref={form} onSubmit={sendEmail}>
//       <label>Nom</label>
//       <input type='text' name='user_name' />
//       <label>Courriel</label>
//       <input type='email' name='user_email' />
//       <label>Message</label>
//       <textarea name='message' />
//       <input type='submit' value='Send' />
//     </form>
//   )
// }
