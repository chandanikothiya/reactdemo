import React from 'react';

//distructring concept use for props
function Fees_fun({ selectcourse }) {
    console.log(selectcourse);

    // const obj1 = {
    //     id:101,
    //     name:'amit'
    // }
    // //distructring
    // const {id,name} = obj1;
    // console.log(id,name,obj1["name"]);

    const fees = {
        fullstack: '$40',
        uiux: '$30',
        graphics: '$20',
        python: '$25'
    }
    console.log(selectcourse,fees[selectcourse]);

    return (
        <div>
            <h4>Fees:{fees[selectcourse]}</h4>
        </div>
    );
}

export default Fees_fun;