import {Link} from 'react-router-dom'
export default function ContactLink() {
  return (
    <div className='contactLink'>
      <Link to='/contact'>
        <p>
          Contactez <br />
          moi
        </p>
      </Link>
    </div>
  )
}

// const ContactLink = () => {
//   return (
//     <a
//       href='Contact'
//       // className='px-6 py-3 text-white bg-blue-3600 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300'>
//      className="button">
//       Contactez-moi
//     </a>
//   )
// }

// export default ContactLink
