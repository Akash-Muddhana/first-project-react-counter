import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [Count, setCount] = useState(15)
  
  const counter=()=>{
    if(Count===20){
      return;
    }
    else{
    console.log(Count);
    setCount(Count+1)
    }
  }
  const reducer=()=>{
    if(Count===0){
      return;
    }
    else{
    console.log(Count);
    setCount(Count-1);
    }
  }
  return (
    
    <>
      <h1>counter {Count}</h1>
      <button onClick={counter}>add</button>
      <br/>
      <button onClick={reducer}>reduce</button>
    </>
  )
}

export default App
