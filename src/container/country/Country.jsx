import React, { Component } from 'react';
import State_country from '../state/State_country';


//stat:-is a object and can change valune on time.

class Country extends Component {

    constructor(props) {
        super(props);
        
        this.state = {
            name: 'India',
            population: '132 Billion'
        }
    }
    
    handleChange = () => {
        console.log("ok",this);

        //for change value of state setState() metods is use
        //this.setstate not work in normal function bescuase normal function not has this refrence in class
        this.setState({
            name:"US",
            population:"20 Billion"
        })
    }

    render() {
        return (
            <div>
                <h1>Country Class Based Component</h1>
                <h2>My Country Is: {this.state.name}</h2>
                <p>Our Population Is: {this.state.population}</p>

                <State_country countryname={this.state.name}/>

                <button onClick={this.handleChange}>Change Country</button>
            </div>
        );
    }
}

export default Country;
// rcc