import React, { useState } from 'react';
import Fees_fun from '../fees/Fees_fun';

function Course_fun(props) {

    const [selectedcourse, setSelectedCourse] = useState("");

    function handleSelect(e) {
        console.log("ok", e.target.value);

        setSelectedCourse(e.target.value);
    }

    console.log(selectedcourse);

    return (
        <div>
            <select name="" id="" onChange={handleSelect}>
                <option value="0">--Select Course--</option>
                <option value="fullstack">Full Stack Development</option>
                <option value="uiux">UIUX</option>
                <option value="graphics">Graphics Development</option>
                <option value="python">Python</option>
            </select>

            <Fees_fun selectcourse={selectedcourse}/>
        </div>
    );
}

export default Course_fun;