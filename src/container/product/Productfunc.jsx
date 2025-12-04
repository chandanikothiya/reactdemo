

import React, { useEffect, useState } from 'react';

const Productfunc = () => {

    const [product, setProduct] = useState([]);

    const datap = async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        setProduct(await response.json())

    }

    useEffect(() => {
        datap();
    }, [])

    console.log(product);
    return (
        <div>
            <div className="conatiner card-cont">
                {
                  product.map((v) => {
                    console.log(v);
                    return(
                         <div className='card'>
                                <div className='cardimg'>
                                    <img src={v.image} alt="card-img" />
                                </div>
                                <div className="card-text">
                                    <h4>{v.title}</h4>
                                    <h4>Price:{v.price}</h4>
                                    <h5>Category: {v.category}</h5>
                                </div>
                            </div>
                    )
                  })
                }
            </div>
        </div>
    );
};

export default Productfunc;