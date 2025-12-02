import React, { Component } from 'react';

class Counter extends Component {

    constructor(props) {
        super(props);

        this.state = {
            count: 0
        }
    }

    handledec = () => {
        this.setState({
            count: this.state.count - 1
        })
    }

    handleinc = () => {
        this.setState({
            count: this.state.count + 1
        })
    }

    render() {
        return (
            <div>
                <button disabled={this.state.count == 0} onClick={this.handledec}>-</button>
                <span>{this.state.count}</span>
                <button disabled={this.state.count == 5} onClick={this.handleinc}>+</button>

            </div>
        );
    }
}

export default Counter;