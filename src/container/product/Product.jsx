import React, { Component } from 'react';

class Product extends Component {

    constructor(props) {
        super(props);

        this.state = {
            product: []
        }
    }

    //    data = async() => {
    //      const response = await fetch("https://fakestoreapi.com/products");
    //     //  const data = await response.json();
    //     //  console.log(data);
    //      this.setState({
    //         product: await response.json()
    //     });
    //      console.log(this.state.product);
    //    }

    componentDidMount = async () => {
        //  this.data();
        const response = await fetch("https://fakestoreapi.com/products");
        this.setState({
            product: await response.json()
        });
        console.log(this.state.product);
    }

    render() {
        return (
            <div>
                {this.state.product.length === 0 ? <i className="fa-solid fa-spinner"></i> : ""}
                <div className="conatiner card-cont">
                    {this.state.product.map((v) => {
                        console.log(v);
                        return (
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

                    })}


                </div>

                {/* {this.state.product.map((v) => {
                    console.log(v);
                    <div></div>
                })} */}
                {/* <h3>hello</h3> */}
            </div>
        );
    }
}

export default Product;