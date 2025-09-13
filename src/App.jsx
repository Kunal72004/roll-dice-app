import React, { useState } from 'react'
import styled from 'styled-components'
import Gameplay from './components/Gameplay'
import GameStart from './components/GameStart';
const App = () => {
  const [IsGameStart, setIsGameStart] = useState(true);
  let play = ((e)=>{
        e.preventDefault();
        setIsGameStart((prev) => !prev);
    })
  return (
    <div>
      {IsGameStart ? <GameStart/> : <Gameplay play={play}/>}
    </div>
  )
}

export default App
const Button = styled.button`
 background-color:red;
`