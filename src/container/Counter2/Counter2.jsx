import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../../redux/actions/counter2.action';


function Counter2(props) {

    const dispatch = useDispatch();
    const c = useSelector(state => state.count)
    console.log(c.count)

    const handleinc = () => {
        dispatch(increment());
    }

    const handledec = () => {
        dispatch(decrement());
    }

    return (
        <div>
            <button onClick={handledec}>-</button>
            {c.count}
            <button onClick={handleinc}>+</button>
        </div>
    );
}

export default Counter2;

//first counter2
//counter.action
//counter.reducer
//index.js(combine)
//store.js(craetestore)
//add provider in app.jsx