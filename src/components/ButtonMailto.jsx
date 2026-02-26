import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';
// import { FaMailBulk } from 'react-icons/fa'

function ButtonMailto( {mailto, label}) {
// const ButtonMailto = ({ mailto, label }) => {
  return (
    <a
      href={mailto}
      onClick={(e) => {
        window.location.href = mailto;
        e.preventDefault();
      }}
      style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
    >
      {label}
      {/* <FaMailBulk className='icone-mail' /> */}
    </a>
  );
}
  
ButtonMailto.propTypes = {
  mailto: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};


export default ButtonMailto
