
import { useEffect } from 'react'
import { useState } from 'react'

const UseEffects = () => {

    const[count, setCount] = useState(0)

    useEffect(() => {
        // Code here will run after the component mounts
        document.title = count;
    }, 
    [count])
// dependency Array.

    return (
        <div>
            <h1>Use Effects Component</h1>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
        </div>
    )
}

export default UseEffects