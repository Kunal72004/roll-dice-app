import React, { useState } from 'react'
import styled from 'styled-components'
import TotalScore from './TotalScore'
import SelectNumber from './SelectNumber'
import RoleDice from './RoleDice'
import { Button } from './styled/Button'
import Rule from './Rule'

const GameStart = () => {
    const [currentDice, setcurrentDice] = useState(1);
    const [IsSelectedNumber, setIsSelectedNumber] = useState();
    const [score, setscore] = useState(0);
    const [Error, setError] = useState("");
    const [ShowRule, setShowRule] = useState(false);
    
    function GenerateRandom(min, max) {
      return Math.floor(Math.random() * (max - min) + min);
    }
  
    const rolldice = () =>{
      if(!IsSelectedNumber){
        setError("You have not selected any number");
        return;
      }
      
      let randomNumber = GenerateRandom(1,7);
      setcurrentDice(randomNumber);

      if(!IsSelectedNumber){
        setscore(0)
      }
      if(IsSelectedNumber == randomNumber){
        setscore(prev => prev+IsSelectedNumber);
      }else{
        setscore(prev => prev - 2);
      }

    }
     
    const resetHandle = ()=>{
      setscore(0);
    }
   
  return (

    <Main>
    <SelectContainer>
        <TotalScore score={score}/>
        <SelectNumber setError={setError} IsSelectedNumber={IsSelectedNumber} setIsSelectedNumber={setIsSelectedNumber} error={Error}/>
    </SelectContainer>
    <RoleDice currentDice={currentDice} rolldice={rolldice} />
    <div className="btn">
      <Button onClick={resetHandle} className='outlinebtn'>Reset</Button>
     {<Button onClick={()=>setShowRule((prev)=>!prev)}>{ShowRule ? "Hide" : "Show"} Rule</Button> } 
    </div>
   {ShowRule && <Rule/>} 
   
    </Main>
  )
}

export default GameStart
const SelectContainer = styled.div`
  display:flex;
  max-width:1100px;
  margin:auto;
  justify-content:space-between;
  align-items:center;
`;

const Main = styled.div`
  .btn{
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:8px;
    margin-top:5px;
    .outlinebtn{
      background-color:transparent;
      color:black;
      border:1px solid black;
      &:hover{
      background-color:black;
      color:white;
      border:none;
      }
    }
  }
`;

