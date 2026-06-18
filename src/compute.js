import React from "react";
import logo from './logo.svg';
import './App.css';
const v=3;
export const handleClick=()=>{
    alert("Total Events:"+v);
    document.getElementById("res").innerText="Button Clicked"
    const msg=document.getElementById("res");
    msg.textContent="Hellooo";
    msg.style.color="purple";
}
export const handleText=()=>{
    const s=document.getElementById("result");
    s.textContent="Oh My God..!";
    s.style.color="purple";
}
function Compute(){
    const n=300
    return(
        <div><center>
            <h1>{n}</h1>
            <button onClick={handleClick}>CLICK ME</button>
            <h3 id="res"></h3>
            <h3 onClick={handleText} id='result'>TEXT</h3></center>
        </div>
        
     
    )
}
export default Compute;