import React from 'react'
import styled from 'styled-components'
import { Button } from './styled/Button'
const Gameplay = ({play}) => {
    
  return (
    <Container>
      <div className='image'>
        <img src="/images/dices.png" alt="" />
      </div>
      <div className='content'>
        <h1>DICE GAME</h1>
      
          <Button className='btn' onClick={play}>Play Now</Button>

       
      </div>
     </Container>
  )
}

export default Gameplay
const Container = styled.div`
    max-width:1180px;
    max-height:100vh;
    margin:90px auto;
    display:flex;
    gap:10px;
    align-items:center;
    justify-content:center;
    text-align:right;
    .image img{
        width:500px;
        height:400px;
    }
    .content h1{
        font-size:60px;
        text-align:right;
        line-height:1.5;
    }
`;
