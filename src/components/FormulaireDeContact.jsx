// import {useRef} from 'react'
// import emailjs from '@emailjs/browser'
// // import { useForm } from 'react-hook-form'

// // export const ContactUs = () => {
//   export default function FormulaireDeContact() {
//   const form = useRef()

//   const sendEmail = (e) => {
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

import  { useState,  } from 'react'
import {useForm} from 'react-hook-form'
import emailjs from '@emailjs/browser'

export default function FormulaireDeContact() {
  //  const Email = (e) => {
  //    e.preventDefault()

  //    emailjs
  //      .sendForm('service_02pmv2k',
  //  'template_z6oiym8', form.current, {
  //        publicKey: 'FzY807v9Ebg2IIjW_',
  //      })
  //      .then(
  //        () => {
  //          console.log('Message envoyé avec succés!')
  //        },
  //        (error) => {
  //          console.log('Problème...', error.text)
  //        }
  //      )
  //  }
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm()
  const [disabled, setDisabled] = useState(false)
  const [alertInfo, setAlertInfo] = useState({
    display: false,
    message: '',
    type: '',
  })

  // Shows alert message for form submission feedback
  const toggleAlert = (message, type) => {
    setAlertInfo({display: true, message, type})

    // Hide alert after 5 seconds
    setTimeout(() => {
      setAlertInfo({display: false, message: '', type: ''})
    }, 5000)
  }

  // Function called on submit that uses emailjs to send email of valid contact form
  const onSubmit = async (data) => {
    // Destrcture data object
    const {name, email, subject, message} = data
    try {
      // Disable form while processing submission
      setDisabled(true)

      // Define template params
      const templateParams = {
        name,
        email,
        subject,
        message,
      }

      // Use emailjs to email contact form data
      await emailjs.send(
        import.meta.env.service_02pmv2k,
        import.meta.env.template_z6oiym8,
        templateParams,
        import.meta.env.FzY807v9Ebg2IIjW_
        // import.meta.env.VITE_FzY807v9Ebg2IIjW
      )

      // Display success alert
      toggleAlert('La soumission du formulaire a réussi!', 'success')
    } catch (e) {
      console.error(e)
      // Display error alert
      toggleAlert('Uh oh. Quelque chose sest mal passé.', 'danger')
    } finally {
      // Re-enable form submission
      setDisabled(false)
      // Reset contact form fields after submission
      reset()
    }
  }

  return (
    <div className='ContactForm'>
      <div className='container'>
        <div className='row'>
          <div className='col-12 text-center'>
            <div className='contactForm'>
              <form
                id='contact-form'
                onSubmit={handleSubmit(onSubmit)}
                noValidate>
                {/* Row 1 of form */}
                <div className='row formRow'>
                  <div className='col-6'>
                    <input
                      type='text'
                      name='name'
                      {...register('name', {
                        required: {
                          value: true,
                          message: 'Entrez votre nom',
                        },
                        maxLength: {
                          value: 30,
                          message: 'Entrez un texte de moins de 30 caractères',
                        },
                      })}
                      className='form-control formInput'
                      placeholder='Name'></input>
                    {errors.name && (
                      <span className='errorMessage'>
                        {errors.name.message}
                      </span>
                    )}
                  </div>
                  <div className='col-6'>
                    <input
                      type='email'
                      name='email'
                      {...register('email', {
                        required: true,
                        pattern:
                          /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
                      })}
                      className='form-control formInput'
                      placeholder='Email address'></input>
                    {errors.email && (
                      <span className='errorMessage'>
                        Entrez une adresse courriel valide. 
                      </span>
                    )}
                  </div>
                </div>
                {/* Row 2 of form */}
                <div className='row formRow'>
                  <div className='col'>
                    <input
                      type='text'
                      name='subject'
                      {...register('subject', {
                        required: {
                          value: true,
                          message: 'Entrez le sujet',
                        },
                        maxLength: {
                          value: 75,
                          message: 'Entrez un texte de moins de 75 caractères',
                        },
                      })}
                      className='form-control formInput'
                      placeholder='Subject'></input>
                    {errors.subject && (
                      <span className='errorMessage'>
                        {errors.subject.message}
                      </span>
                    )}
                  </div>
                </div>
                {/* Row 3 of form */}
                <div className='row formRow'>
                  <div className='col'>
                    <textarea
                      rows={3}
                      name='message'
                      {...register('message', {
                        required: true,
                      })}
                      className='form-control formInput'
                      placeholder='Message'></textarea>
                    {errors.message && (
                      <span className='errorMessage'>
                        Entrez votre message.
                      </span>
                    )}
                  </div>
                </div>

                <button
                  className='submit-btn btn btn-primary'
                  disabled={disabled}
                  // type='submit'>
                  type='submit' onClick='sendMail'>
                  
                  {/* Submit */}
                Envoyer le message.
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {alertInfo.display && (
        <div
          className={`alert alert-${alertInfo.type} alert-dismissible mt-5`}
          role='alert'>
          {alertInfo.message}
          <button
            type='button'
            className='btn-close'
            data-bs-dismiss='alert'
            aria-label='Close'
            onClick={() =>
              setAlertInfo({display: false, message: '', type: ''})
            } // Clear the alert when close button is clicked
          ></button>
        </div>
      )}

    </div>
  )

}
