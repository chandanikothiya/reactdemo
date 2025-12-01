import React, { Component } from 'react';

class Fees extends Component {
    render() {
        return (
            <div>
               <h3>
                {this.props.cname} Fees:
                {this.props.cname == "UIUX" ?
                "20000" : "50000"
                }
                </h3> 
            </div>
        );
    }
}

export default Fees;