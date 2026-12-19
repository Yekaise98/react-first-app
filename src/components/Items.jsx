import React from 'react'

const Items = () => {
    const age =17;
  return (
    <div>
        {
            (age>=18)?(
                <>
                <h1>You are eligible for the voting</h1>
                </>
            ):(
                <>
                <h1>You are not eligible for the voting</h1>
                </>
            )
        }
    </div>
  );
}

export default Items