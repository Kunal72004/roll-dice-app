import React from 'react'
import styled from 'styled-components'

const SelectNumber = ({setError,IsSelectedNumber,setIsSelectedNumber,error}) => {
     const arrNumber= [1,2,3,4,5,6];
     
     const numberSelect =(val)=>{
        setIsSelectedNumber(val);
        setError("");
     }
     
  return (
    <Container>
      <p className='error'>{error}</p>
    <SelectContainer>
      {arrNumber.map((val,i)=><BoxContainer onClick={()=>numberSelect(val)} IsSelect={IsSelectedNumber == val} key={i}>{val}</BoxContainer>)}
     
    </SelectContainer>
    <p>Selectd Number</p>
    </Container>
    
  )
}

export default SelectNumber
const Container = styled.div`
    display:flex;
    flex-direction:column;
    gap:22px;
    text-align:right;
    font-weight:700;
    .error{
      padding-top:40px;
     color:red;
     line-height:0;
    }
`;
const SelectContainer = styled.div`
    display:flex;
    gap:22px;
`;
const BoxContainer = styled.div`
    border:1px solid black;
    width:50px;
    height:50px;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:20px;
    font-weight:700;
    background-color:${(props)=>(props.IsSelect ?"black" :"white")};
    color:${(props)=>(props.IsSelect ?"white" :"black")};
`;