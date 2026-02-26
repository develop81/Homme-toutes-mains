import { useState } from 'react';
import PropTypes from 'prop-types';
import { SurveyContext } from '../contexts/SurveyContext';

export const SurveyProvider = ({children}) => {
  const [survey, setSurvey] = useState(null)

  return (
    <SurveyContext.Provider value={{survey, setSurvey}}>
      {children}
    </SurveyContext.Provider>
  )
}

SurveyProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
