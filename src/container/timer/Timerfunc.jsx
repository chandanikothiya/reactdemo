import React, { useEffect, useState } from 'react';

function Timerfunc(props) {

    const [time,setTime] = useState(new Date())

    console.log(time);

    const tick = () => {
        setTime(new Date())
    }

    useEffect(() => {
        //3. componentDidMount //5.componentDidUpdate
        const timeRef = setInterval(tick,1000)

        //6.componentWillUnmount
        return () => {
            clearInterval(timeRef)
        }
    },[])
    
    return (
        <div>
           {time.toLocaleTimeString()}
        </div>
    );
}

export default Timerfunc;