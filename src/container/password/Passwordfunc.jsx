import React, { useState } from 'react';

function Passwordfunc(props) {

    const [pass,setPass] = useState(true);

    function handlePass() {
        setPass(!pass);
    }

    return (
        <div>
            <h4>Function based</h4>
            <input type={pass ? "password" : "text"} placeholder='enter password'></input>
            <button onClick={handlePass}>{pass ? <i className="fa-solid fa-eye"></i> :  <i className="fa-solid fa-eye-slash"></i>}</button>
            {/* <button onClick={() => {(!pass)}}>{pass ? <i className="fa-solid fa-eye"></i> :  <i className="fa-solid fa-eye-slash"></i>}</button> */}
        </div>
    );
}

export default Passwordfunc;