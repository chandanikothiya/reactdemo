import React, { useState } from 'react';

function Counter_func(props) {

    const [count, setCount] = useState(0)

    function handledec() {
        setCount(count - 1)
    }

    function handleinc() {
        setCount(count + 1)
    }

    return (
        <div>

            <button disabled={count == 0} onClick={handledec}>-</button>
            <span>{count}</span>
            <button disabled={count == 5} onClick={handleinc}>+</button>


        </div>
    );
}

export default Counter_func;