// import React from 'react'
import {Link} from 'react-router-dom'
// import {ReactComponent as backgroundArbreSec} from '../assets/backgroundArbreSec.svg'
// import Main from '../Layout/Main.jsx'
// import arbreSec from '../assets/arbre-sec.svg';
// const backgrounArbreSec = '../assets/backgroundArbreSec.svg'
function Error() {
  return (
    // <Main>
    <div className='backgroundImage'>
      <img src='../assets/backgroundArbreSec.svg' alt='' height='100' width='200' />
    {/* <backgroundArbreSec className="svg"></backgroundArbreSec>  */}
      {/* <img src={arbreSec} alt='Un arbre sec dans la campagne' /> */}
      {/* <div className='bg'>[url(../assets/backgroundArbreSec.svg)]</div> */}
      <div className='error'>
        <h1>404</h1>
        <h2>Oups! la page que vous avez demandez n&apos;existe pas.</h2>

        <Link className='error-link' to='/'>
          Retourner sur la page d’accueil
        </Link>
      </div>
    </div>
    // </Main>
  )
}

export default Error
