import React from 'react'
import { useState } from 'react'

const Form_Handling = () => {


    // const[name, setName] = useState('')
    // const[email, setEmail] = useState('')
    // const[password, setPassword] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    const changeHandler = (e) => {

        const { name, value } = e.target
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData.name, formData.email, formData.password)
    }


    return (
        <>
            <form onSubmit={handleSubmit}>

                <div>
                    Name: <input type="text" value={formData.name} onChange={changeHandler} name="name" />
                </div>
                <br />
                <div>
                    Email: <input type="email" value={formData.email} onChange={changeHandler} name="email" />

                </div>
                <br />
                <div>
                    Password: <input type="password" value={formData.password} onChange={changeHandler} name="password" />
                </div>

                <input type="submit" value="Submit" />

            </form>
        </>
    )
}

export default Form_Handling