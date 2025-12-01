import React from 'react';

function State(props) {
    return (
        <div>
            <h4>
                Our State:
                {props.name == 'India' ?
                "Gujrat,Rajasthan" :
                " California, Colorado"    
            }
            </h4>
        </div>
    );
}

export default State;