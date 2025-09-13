import React from 'react'
import styled from 'styled-components';

const Rule = () => {
  return (
    <Main>
      <h2>How to play dice game</h2>
      <div className="text">
        <p>Select any number</p>
        <p>Click on dice image</p>
        <p>after click on  dice  if selected number is equal to dice number you will get same point as dice </p>
        <p>if you get wrong guess then  2 point will be dedcuted </p>
      </div>
    </Main>
  )
}

export default Rule
const Main = styled.div`
    background-color:#FBF1F1;
    padding:20px;
    width:700px;
    height:98px;
    margin:0 auto;
    h1{
        font-size:20px;
        font-weight:bold;
        
    }
    .text p{
        font-size:14px;
        
    }
    .text{
        margin-top:20px;
    }

`;