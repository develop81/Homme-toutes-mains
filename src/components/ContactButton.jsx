const ContactButton = () => {
  const handleClick = () => {
    // Vous pouvez remplacer cette alerte par une redirection vers une page de contact
    // alert('Vous allez être redirigé vers la page de contact.')
    // Pour rediriger, vous pouvez utiliser `window.location.href = '/contact';`
    window.location.href = '/contact'
  }

  return <button onClick={handleClick}>Contactez moi vite!</button>
}



export default ContactButton
