import React, { Component } from 'react';

//props : - Props are arguments passed into React components.
// Props are passed to components via HTML attributes.
//props stands for properties.

class State_country extends Component {
    render() {
        return (
            <div>
                <h4>
                    Our State:
                    {this.props.countryname == 'India' ?
                        "Gujarat,Rajasthan" :
                        " California, Colorado"
                    }
                </h4>
            </div>
        );
    }
}

export default State_country;