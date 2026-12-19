import React from 'react'

const Product = ({ name, price }) => {
    // const myStyle={
    //     backgroundColor: 'pink',
    //     color: 'black',
    //     padding: '10px',
    //     magin: '10px',
    //     border:'1px solid black',
    //     borderRadius:'10px'
    // }
    return (
        <div className='config' >

            <h1>Brand-Name - {name}</h1>
            <h2>Price - {price}</h2>
        </div>
    );
};

export default Product;