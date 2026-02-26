import {useState, useEffect} from 'react'

const SwitchTheme = () => {
  const [theme, setTheme] = useState('light')

 useEffect(() => {
    const body = document.documentElement;
    if (theme === 'dark') {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
  // useEffect(() => {
  //   const root = document.documentElement
  //   if (theme === 'dark') {
  //     root.style.setProperty('--ecriture', '#f1f1f1')
  //     root.style.setProperty('--background', '#202626')
  //   } else {
  //     root.style.setProperty('--ecriture', '#262626')
  //     root.style.setProperty('--background', '#f1f1f1')
  //   }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <div>
      <button className='changeTheme' onClick={toggleTheme}>
        {/* Switch le theme{' '} */}
        {theme === 'light' ? 'Switch Mode nuit' : 'Switch Mode jour'}
      switch
      </button>
    </div>
  )
}

export default SwitchTheme
// if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
//   document.documentElement.style.setProperty('--ecriture', '#f1f1f1')
// } else {
//   document.documentElement.style.setProperty('--ecriture', '#262626')
// }

// if (window.matchMedia('(prefers-color-scheme: light)').matches) {
//   document.documentElement.style.setProperty('--ecriture', '#262626')
// } else {
//   document.documentElement.style.setProperty('--ecriture', '#f1f1f1')
// }

//     if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
//       alert('Dark mode!')
//     } else
//     {
//       alert('Light mode!')
// }

// function SwitchTheme
//     // const switchThemeBtn = document.querySelector('.changeTheme')
//     let toggleTheme = 0;

//     switchThemeBtn.addEventListener('click', () => {

//         if(toggleTheme === 0) {

//             document.documentElement.style.setProperty('--ecriture', '#262626');
//             document.documentElement.style.setProperty('--background', '#f1f1f1');
//             toggleTheme++;

//         } else {

//             document.documentElement.style.setProperty('--ecriture', '#f1f1f1');
//             document.documentElement.style.setProperty('--background', '#202626');
//             toggleTheme--;

//       }

//       <div>

//   <svg
//     className='sun-and-moon'
//     aria-hidden='true'
//     width='24'
//     height='24'
//     viewBox='0 0 24 24'>
//   </svg>

//   <svg className="sun-and-moon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
//     <circle className="sun" cx="12" cy="12" r="6" mask="url(#moon-mask)" fill="currentColor" />
//     <g className="sun-beams" stroke="currentColor">
//       …
//     </g>
//     <mask className="moon" id="moon-mask">
//       <rect x="0" y="0" width="100%" height="100%" fill="white" />
//       <circle cx="24" cy="10" r="6" fill="black" />
//     </mask>
//   </svg>
// </div>

//     })

// // function ChangeTheme() {
// //     return  <div className="changeTheme">Switch le theme</div>
// // }
// export default switchThemeBtn



// <svg
//         className='sun-and-moon'
//         aria-hidden='true'
//         width='24'
//         height='24'
//         viewBox='0 0 24 24'>
//         <circle
//           className='sun'
//           cx='12'
//           cy='12'
//           r='6'
//           mask='url(#moon-mask)'
//           fill='currentColor'
//         />
//         <p className='sun-beams' stroke='currentColor'>
//           {/* ... */}
//         </p>
//         <mask className='moon' id='moon-mask'>
//           <rect x='0' y='0' width='100%' height='100%' fill='white' />
//           <circle cx='24' cy='10' r='6' fill='black' />
//         </mask>
//       </svg>