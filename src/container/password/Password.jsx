import React, { Component } from 'react';

class Password extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pass: false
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
                <input type={this.state.pass ? "text" : "password"} name="pass" id="pass" placeholder='enter password' />
                <button onClick={this.handleshow}>{this.state.pass ? <i className="fa-regular fa-eye"></i> : <i class="fa-solid fa-eye-slash"></i>}</button>
            </div>
        );
    }
}

export default Password;