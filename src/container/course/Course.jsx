import React, { Component } from 'react';
import Fees from '../fees/Fees';

class Course extends Component {
    constructor(props) {
        super(props);
        
        this.state = {
            cname:'UIUX',
        }
    }
    
    handlechange = () => {
        this.setState({
            cname:"FullStack"
        })
    }

    render() {
        return (
            <div>
                <h1>class based</h1>
                <h2>Course Name:{this.state.cname}</h2>
                {/* <h3>{this.state.cname} Fess : {this.state.fees}</h3> */}

                <Fees cname={this.state.cname}/>

                <button onClick={this.handlechange}>Change Course</button>
            </div>
        );
    }
}

export default Course;