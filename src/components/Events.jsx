import React from 'react'

const Events = () => {

        const clickButton= () => {
            alert("Just now you clicked the button")
        }

        const bg_colour=()=>{

            document.body.style.backgroundColor="red"
            document.body.style.color="white"
        }
        const bg_light=()=>{

            document.body.style.backgroundColor="black"
            document.body.style.color="white"
        }

        const bg_pink=()=>{
            document.body.style.backgroundColor="white"
            document.body.style.color="pink"
        }
    
  return (
    <>
    <h1>Events in React</h1>
    <button onClick={clickButton}>Click Me</button>
    <button onClick={bg_colour}>Change Background color</button>
    <button onClick={bg_light}>Change to Light Mode</button>
    <button onClick={bg_pink}>Change to pink background</button>
    </>
  )
}

export default Events