import React from 'react';

function Fees_fun(props) {
    return (
        <div>
            <h3>{props.cname} Fees :
                {props.cname == "UIUX" ? "20000" : "50000"}
            </h3>
        </div>
    );
}

export default Fees_fun;