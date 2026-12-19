import React from 'react'

const Filter = () => {

    const users = [
        {
            id: 100,
            name: "Vinod",
            active: true
        },
        {
            id: 102,
            name: "Vishal",
            active: false
        },
        {
            id: 103,
            name: "Rishav",
            active: true
        }

    ]
    return (
        <div>
            {
                users.filter((user) => !user.active).map((user) => (
                    <div key={user.id}>
                        <h1>{user.name}</h1>
                    </div>
                ))
            }
        </div>
    )
}

export default Filter