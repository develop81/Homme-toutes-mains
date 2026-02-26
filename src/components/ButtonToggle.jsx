
import {useState, useEffect} from 'react'
// import Main from '../Layout/Main.jsx'
// import {Link} from 'react-router-dom'
// function ButtonToggle() { 
const ButtonToggle = () => {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const root = document.body
    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <>
      <button className='ButtonToggle' onClick={toggleTheme}>
        {theme === 'light' ? 'Theme nuit' : 'Theme jour'}
      </button>
    </>
  )
}
export default ButtonToggle



// import { useState, useEffect } from 'react'


// const ButtonToggle = () => {

//   const [theme, setTheme] = useState('light')

//   useEffect(() => {
//     document.body.className = theme
//   }, [theme])

//   return (
//     <button
//       className='ButtonToggle'
//       onClick={() => {
//         setTheme(theme === 'light' ? 'dark' : 'light')
//       }}
//     >
//       {theme === 'light' ? 'nuit' : 'jour'}
//     </button>
//   )
// }

// const ButtonToggle = document.querySelector('.ButtonToggle')

// ButtonToggle.addEventListener('click', () => {

//     const body = document.body

//     if (body.classList.contains('dark')) {
//         body.classList.add('light')
//         body.classList.remove('dark')
//         ButtonToggle.innerHTML = 'nuit'

//     }else if (body.classList.contains('light')) {
//         body.classList.add('dark')
//         body.classList.remove('light')
//         ButtonToggle.innerHTML = 'jour'
//     }
// export default ButtonToggle

  // import React, { useState, useEffect } from 'react';

  // const ButtonToggle = () => {
  //   const [theme, setTheme] = useState('light');

  //   useEffect(() => {
  //     const body = document.body;
  //     if (theme === 'dark') {
  //       body.classList.add('dark');
  //       body.classList.remove('light');
  //     } else {
  //       body.classList.add('light');
  //       body.classList.remove('dark');
  //     }
  //   }, [theme]);

  //   const toggleTheme = () => {
  //     setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  //   };

  //   return (
  //     <button className="ButtonToggle" onClick={toggleTheme}>
  //       {theme === 'light' ? 'nuit' : 'jour'}
  //     </button>
  //   );
  // };

  // export default ButtonToggle;