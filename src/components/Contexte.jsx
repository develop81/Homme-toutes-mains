// import { useState, createContext } from 'react'
// import PropTypes from 'prop-types';
// export const ThemeContext = createContext()

// export const ThemeProvider = ({ children }) => {
// ThemeProvider.propTypes = {
//   children: PropTypes.node.isRequired,
// };
//   const [theme, setTheme] = useState('light')
//   const toggleTheme = () => {
//     setTheme(theme === 'light' ? 'dark' : 'light')
//   }

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   )
// }

// export const SurveyContext = createContext()

// export const SurveyProvider = ({ children }) => {
// SurveyProvider.propTypes = {
//   children: PropTypes.node.isRequired,
// };
//     const [answers, setAnswers] = useState({})
//     const saveAnswers = (newAnswers) => {
//         setAnswers({ ...answers, ...newAnswers })
//     }

//     return (
//         <SurveyContext.Provider value={{ answers, saveAnswers }}>
//             {children}
//         </SurveyContext.Provider>
//     )
// }