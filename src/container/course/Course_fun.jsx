import React, { useState } from 'react';
import Fees_fun from '../fees/Fees_fun';

function Course_fun(props) {

    const [cname,setCname] = useState('UIUX');

    const handleChange = () => {
        setCname("Full Stack");
    }

    return (
        <div>
            <h1>function based</h1>
            <h2>Course: {cname}</h2>
            <Fees_fun cname={cname}/>

            <button onClick={handleChange}>Change Course</button>
        </div>
    );
}

export default Course_fun;