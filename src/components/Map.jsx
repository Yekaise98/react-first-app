import React from 'react'

const Map = () => {
    // const names=["Vinod","Ramesh","Suresh","Mahesh"];

    const smartPhones = [

        {
            id: 101,
            name: "iphone 16",
            image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61135j8fPJL._AC_UY436_FMwebp_QL65_.jpg"
        },
        {
            id: 102,
            name: "OnePlus",
            image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61rbuaZn+AL._AC_UY436_FMwebp_QL65_.jpg"
        },
        {
            id: 103,
            name: "iphone 17 pro",
            image: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71JGCn1z1TL._AC_UY436_FMwebp_QL65_.jpg"
        }

    ]

    return (
        <div>
            {
                smartPhones.map((smartPhone)=>
                    <div key={smartPhone.id} style={{width:'200px',padding:'10px',gap:'20px'}}>
                        <h1>{smartPhone.name}</h1>
                        <img src={smartPhone.image} alt={smartPhone.name} />
                    </div>
                )

            }


        </div>
    )
}

export default Map

