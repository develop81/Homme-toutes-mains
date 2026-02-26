

function ButtonContactezMoi() {
     const handleClick = () => {
       alert('Button clicked!')
     }
    return (
      
 <div className="buttonContactezMoi">
      <h1>Welcome to Some Page</h1>
      <ButtonContactezMoi label="Click Me" onClick={handleClick} />
    </div>
    
  )
}

export default ButtonContactezMoi