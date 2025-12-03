import React, { Component } from 'react';

class Password extends Component {
    constructor(props) {
        super(props);
        this.state = {
            showpass: false
        }
    }
    
    handleshow = () => {
        this.setState({
            showpass: !(this.state.showpass)
        })
    }

    render() {
        console.log(this.state.showpass);
        
        return (
            <div>
              <input type={this.state.showpass ? "text" : "password"} name="pass" id="pass" placeholder='enter password'/>
              <button onClick={this.handleshow}>{this.state.showpass ? <i className="fa-regular fa-eye"></i> : <i className="fa-solid fa-key"></i>}</button>
            </div>
        );
    }
}

export default Password;