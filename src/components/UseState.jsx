import React from 'react'
import {useState} from 'react'

const UseState = () => {

   // let count=0;
    const [count, setCount] = useState(0)
    const increaseCount = () => {
        // count++;
        // console.log("Increasing Count :",count);

        setCount(count+1);
    }
    const decreaseCount = () => {
        setCount(count-1);
        // console.log("Decreasing Count :",count);
    }

  return (
    <div>
        <h1>UseState</h1>
        <h1>Counter = {count}</h1>
        <button onClick={increaseCount}>Increase count</button>
        <button onClick={decreaseCount}>Decrease count</button>

         
        
    </div>
  )
}

export default UseState