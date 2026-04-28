import { useState } from 'react'
import'./App.css'

export default function App(){
  const[descurtidas, setdesCurtidas] = useState(0)

  function Dislike (){
    if(curtidas>0)
    setCurtidas(curtidas - 1 )
   
  
  }

 const [curtidas, setCurtidas] = useState(0)

  function like(){
  setCurtidas(curtidas +1)
    
  }

  function zerar(){
     return(
      setCurtidas(0)
     )
  }
  return(
    <div className='hero'>
    <h1>Aceita uma curtida ai?</h1>
    <p>Curtidas: {curtidas}</p>
    <div className='btns'>
      <button onClick={like}>Like</button>
      <button onClick={zerar}>Zerar</button>
      <button onClick={Dislike}>Dislike</button>
    </div>
    </div>
  )
}
