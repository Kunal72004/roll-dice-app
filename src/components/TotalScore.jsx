import React from 'react'
import styled from 'styled-components'
const TotalScore = ({score}) => {
  return (
    <Score>
      <h1>{score}</h1>
      <p>Total Score</p>
    </Score>
  )
}

export default TotalScore
const Score = styled.div`
    text-align:center;
    width:150px;
    height:150px;
    display:grid;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    line-height:0;
    
    h1{
        font-size:70px;
        font-weight:500;
        line-height:0;
        margin-top:30px;
    }
    p{
        
        font-size:15px;
        font-weight:500;
        line-height:0;
        margin-bottom:20px;
    }
`;