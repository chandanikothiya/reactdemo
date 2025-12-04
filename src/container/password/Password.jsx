import React, { Component } from 'react';

class Password extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pass: true
        }
    }

    handleshow = () => {
        this.setState({
            pass: !(this.state.pass)
        })
    }

    render() {
        console.log(this.state.showpass);

        return (
            <div>
                <h4>class based</h4>
                <input type={this.state.pass ? "password" : "text"} name="pass" id="pass" placeholder='enter password' />
                <button onClick={this.handleshow}>{this.state.pass ? <i className="fa-solid fa-eye"></i> :  <i className="fa-solid fa-eye-slash"></i>}</button>
            </div>
        );
    }
}

export default Password;