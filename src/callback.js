import React,{useState} from "react";
function CounterClock(){
    const[count,SetCount]=useState(0);
    function handleDecrease(){
        SetCount(count-1);
    }
    function handleIncrease(){
        SetCount(count+1);
    }
    function handleReset(){
        SetCount(0);
    }
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <h1>Counter Clock</h1>
            <h2>{count}</h2>
            <button onClick={()=>SetCount(count-1)}>Decrease</button>
            <button onClick={()=>SetCount(count+1)}>Increase</button>
            <button onClick={()=>SetCount(0)}>RESET</button>
        </div>
    );
}
export default CounterClock;