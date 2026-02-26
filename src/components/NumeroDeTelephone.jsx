import { FaPhoneSquare,  } from 'react-icons/fa'

function NumeroDeTelephone() {
  return (
    <div>
      <div className='button-numeroDeTelephone'>
        {/* <strong>Numéro de téléphone:</strong> +33 6 81 85 01 03 */}
        <a href='tel:+33 6 81 85 01 03'>Passer un appel</a>
      </div>
      {/* <span className='material-symbols-outlined'>smartphone</span> */}
      <FaPhoneSquare className='icone-phone' />
    </div>
  )
}

export default NumeroDeTelephone
