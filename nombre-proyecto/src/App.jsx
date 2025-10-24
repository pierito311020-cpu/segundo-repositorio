import { useState,useEffect } from 'react'

function App() {
  const [state, setState] = useState('');

  useEffect(()=>{
    fetch('http://localhost:3000/saludo')
    .then((respuesta)=>{
      const respuesta1=respuesta.json();
      respuesta1.then((respuesta2)=>{
        console.log(respuesta2);
        setState(respuesta2);
      })
    }).catch((error)=>{
      console.log(error);
    })
  },[])

  return (
    <div>
      {JSON.stringify(state)}
    </div>
  )
}

export default App
