import React, { useState } from 'react';

function Passwordfunc(props) {

    const [pass,setPass] = useState(false)

    function handleInput(e) {
        setPass(!pass);
    }
    
    return (
        <div>
            <h4>Function based</h4>
            <input type={pass ? "text" : "password"} placeholder='enter password' name='pass' id='pass'></input>
            <button onClick={handleInput}>{pass ? <i className="fa-regular fa-eye"></i> : <i class="fa-solid fa-eye-slash"></i> }</button>
        </div>
    );
}

export default Passwordfunc;