import React, { Component } from 'react';

class Timer extends Component {

    //step 1
    constructor(props) {
        super(props);

        console.log("Step 1:constructor");

        this.state = {
            time: new Date()
        }
    }

    tick = () => {
        // console.log("tick");
        this.setState({
            time: new Date()
        })
    }

    //step 3: (componentDidMount is arrow function and normal function)
    componentDidMount = () => {
        console.log("step 3:componentDidMount");
        this.timeref = setInterval(this.tick, 1000)
    }

    //step 5
    componentDidUpdate = (prevProps, prevState) => {
        console.log("step 5:componentDidUpdate");
        console.log("previous state:", prevState.time);
        console.log("current state:", this.state.time);
    }

    //step6
    componentWillUnmount = () => {
        console.log("step 6:componentWillUnmount");
        clearInterval(this.timeref);
    }

    //step:2/4 :- render means first time component load
    render() {
        console.log("Step 2/4:render");

        return (
            <div>
                {
                    this.state.time.toLocaleTimeString()
                }
            </div>
        );
    }
}

export default Timer;