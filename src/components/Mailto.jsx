// import React from 'react';
import PropTypes from 'prop-types';
// import {FaMailBulk} from 'react-icons/fa'
const Mailto = ({ email, subject, body, children }) => {
    return (
        <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>
            {children}
        </a>
    );
};
Mailto.propTypes = {
    email: PropTypes.string.isRequired,
    subject: PropTypes.string,
    body: PropTypes.string,
    children: PropTypes.node
};

Mailto.defaultProps = {
    subject: '',
    body: '',
    children: ''
};
export default Mailto;