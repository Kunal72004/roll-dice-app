import React, { useState } from 'react'
import styled from 'styled-components'

    const RoleDice = ({currentDice,rolldice}) => {
     
 
  return (
    <Container>
      <div className='dice_image'>
        <img onClick={rolldice} src={`/images/dice/dice_${currentDice}.png`} alt="dice" />
      </div>
      <p>Click on Dice to roll</p>
    </Container>
  )
}

export default RoleDice
const Container = styled.div`
    display:flex;
    flex-direction:column;
    align-items:center;
    margin-top:20px;
    .dice_image img{
        width:200px;
        height:200px;
        cursor:pointer;
    }
    p{
        margin-top:3px;
        font-size:18px;
        font-weight:600;
    }
`;