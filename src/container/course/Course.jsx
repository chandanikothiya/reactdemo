import React, { Component } from 'react';
import Fees from '../fees/Fees';

class Course extends Component {

    constructor(props) {
        super(props);

        this.state = {
            selectcourse: ''
        }
    }

    handleSelect = (e) => {
        console.log("ok", e.target.value);

        this.setState({
            selectcourse: e.target.value
        })
    }


    render() {   
         console.log(this.state.selectcourse);     
        return (
            <div>
                <select name="" id="" onChange={this.handleSelect}>
                    <option value="0">--Select Course--</option>
                    <option value="fullstack">Full Stack Development</option>
                    <option value="uiux">UIUX</option>
                    <option value="graphics">Graphics Development</option>
                    <option value="python">Python</option>
                </select>
                <Fees selectcourse={this.state.selectcourse}/>
            </div>
        );
    }
}

export default Course;