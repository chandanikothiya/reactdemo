import React, { Component } from 'react';

class Fees extends Component {

    render() {
        const fees = {
            fullstack: '$40',
            uiux: '$30',
            graphics: '$20',
            python: '$25'
        }
        console.log(fees);
        
        return (
            <div>
                <h3>{fees[this.props.selectcourse]}</h3>
            </div>
        );
    }
}

export default Fees;