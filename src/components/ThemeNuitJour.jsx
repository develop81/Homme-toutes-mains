
// // function themeNuitJour() {
// //   const date = new Date()
// //   const hour = date.getHours()
// //   if (hour > 5 || hour < 19) {
// //     document.documentElement.style.setProperty('--ecriture', '#262626')
// //     document.documentElement.style.setProperty('--background', '#f1f1f1')
// //   } else {
// //     document.documentElement.style.setProperty('--ecriture', '#f1f1f1')
// //       document.documentElement.style.setProperty('--background', '#262626')
// //     }

// import { useState, useEffect } from 'react';

// const ThemeNuitJour = () => {
//   const [theme, setTheme] = useState('light');

//   useEffect(() => {
//     const date = new Date();
//     const hour = date.getHours();
//     if (hour < 19 && hour > 5) {
//       setTheme('light');
//     } else {
//       setTheme('dark');
//     }
//   }, []);

//   useEffect(() => {
//     // const root = document.documentElement;
//     if (theme === 'dark') {
//       //   root.style.setProperty('--ecriture', '#f1f1f1');
//       //   root.style.setProperty('--background', '#262626');
//       // } else {
//       //   root.style.setProperty('--ecriture', '#262626');
//       //   root.style.setProperty('--background', '#f1f1f1');
//       // }
//       // }, );

//       const toggleTheme = () => {
//         setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
//       };

//       return (
//         <div>
//           <button className="changeTheme" onClick={toggleTheme}>
//             {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
//           </button>
//         </div>
//       );
//     };
//   });
// }
// export default ThemeNuitJour


