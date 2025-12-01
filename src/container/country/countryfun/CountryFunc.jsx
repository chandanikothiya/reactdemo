import React, { useState } from 'react';
import State from '../../state/State';

//hook:-Hooks allow functions to have access to state and other React features without using classes.
//They provide a more direct API to React concepts like props, state, context, refs, and lifecycle.


function CountryFunc(props) {

    const [name,setName] = useState("India"); //hook
    const [population,setPopulation] = useState("132 Billions"); 

    const handleChange = () => {
        console.log("ok");
        
        setName("USA");
        setPopulation("20 Billion");
    }

    // function handleChange() {
    //     console.log("ok");
        
    //     setName("USA");
    //     setPopulation("20 Billion");
    // }

    return (
        <div>
            <h1>Country Function Base Component</h1>
            <h2>My Country Is: {name}</h2>
            <p>Our Population Is: {population}</p>

            <State name={name}/>
            <button onClick={handleChange}>Change Country</button>
        </div>
    );
}

export default CountryFunc;