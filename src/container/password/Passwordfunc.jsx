import React, { useState } from 'react';

function Passwordfunc(props) {

    const [showpass,setShowPass] = useState(false)

    function handleInput(e) {
        setShowPass(!showpass);
    }

    console.log(showpass);
    
    return (
        <div>
            <input type={showpass ? "text" : "password"} placeholder='enter password' name='pass' id='pass'></input>
            <button onClick={handleInput}>{showpass ? <i className="fa-regular fa-eye"></i> : <i className="fa-solid fa-key"></i> }</button>
        </div>
    );
}

export default Passwordfunc;