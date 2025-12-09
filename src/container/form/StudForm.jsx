import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function StudForm(props) {

    const [formdata, setFormData] = useState({ name: '', dob: '', city: '' });
    const [errordata,setErrorData] = useState({});
    const [validated, setValidated] = useState(false);

    function handleChange(e) {
        console.log(e.target.name, e.target.value, { [e.target.name]: e.target.value });
        setFormData({ ...formdata, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault();
        // console.log(formdata);

        let allerror = {};

        var regex = /^[a-zA-Z ]{2,30}$/;
        console.log(regex.test(formdata.name));
        
        if (formdata.name === "") {
            allerror.nameerr = "Pls Enter Name"
        } else if (!regex.test(formdata.name)) {
            allerror.nameerr = "Pls Enter Valid Name"
        }
        else {
            allerror.nameerr = ""
        }

        console.log(allerror);
        setErrorData(allerror);
        setValidated(true);
    }
console.log(errordata);

    return (
        <Container>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text"
                        name='name'
                        placeholder='Enter Name'
                        required 
                        onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errordata?errordata.nameerr:null}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="dob">
                    <Form.Label>Date Of Birth</Form.Label>
                    <Form.Control type="date"
                        name='dob'
                        onChange={handleChange}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="dob">
                    <Form.Label>City</Form.Label>
                    <Form.Select aria-label="city"
                        name='city'
                        onChange={handleChange}
                    >
                        <option value={''}>--Select City--</option>
                        <option value="surat">Surat</option>
                        <option value="vapi">Vapi</option>
                        <option value="rajkot">Rajkot</option>
                        <option value="ahemdabad">Ahemdabad</option>
                        <option value="morbi">Morbi</option>
                        <option value="bardoli">Bardoli</option>
                    </Form.Select>
                </Form.Group>
                <Button type="submit">Submit form</Button>
            </Form>
        </Container>
    );
}

export default StudForm;