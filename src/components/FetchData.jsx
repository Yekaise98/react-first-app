import React from 'react'
import {useEffect, useState} from 'react'

const FetchData = () => {
    const [data, setData] = useState([])

    useEffect(() => {

    const fetchData= async()=>{
        const value =  await fetch("https://jsonplaceholder.typicode.com/todos")
        const api_data = await value.json()
        setData(api_data)

    }
    fetchData()
      
    }, [])

  return (
    <div>

        {
            data.map((item)=>
            <div key={item.id}  style={{textAlign:'center', backgroundColor:'pink'}}>
                <h1>{item.title}</h1>
                <h1>{item.completed}</h1>
                </div>
                )
        }

    </div>
  )
}

export default FetchData