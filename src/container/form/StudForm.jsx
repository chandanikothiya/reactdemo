import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function StudForm(props) {

    const [formdata, setFormData] = useState({ name: '', dob: '', city: '' });
    //  const [validated, setValidated] = useState(false);
    const [errordata, setErrorData] = useState({});

    function handleChange(e) {
        console.log(e.target.name, e.target.value, { [e.target.name]: e.target.value });
        setFormData({ ...formdata, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault();
        // console.log(formdata);

        let allerror = {};
        let formerr = false;

        var regex = /^[a-zA-Z ]{2,30}$/;
        console.log(regex.test(formdata.name));

        if (formdata.name === "") {
            allerror.nameerr = "Pls Enter Name"
            formerr = true;
        } else if (!regex.test(formdata.name)) {
            allerror.nameerr = "Pls Enter Valid Name"
            formerr = true;
        }
        else {
            allerror.nameerr = ""
        }

        if (formdata.dob === "") {
            allerror.doberr = "Pls Selcte Date"
            formerr = true;
        } else if (new Date(formdata.dob) > new Date()) {
            allerror.doberr = "Pls Select Past Date"
            formerr = true;
        } else {
            allerror.doberr = ""
        }

        // if (formdata.dob === "") {
        //     allerror.doberr = "Pls Selcte Date"
        // } else {
        //     if (new Date(formdata.dob) > new Date()) {
        //         allerror.doberr = "Pls Select Past Date"
        //     } else {
        //         allerror.doberr = ""
        //     }
        // }

        if (formdata.city === "") {
            allerror.cityerr = "pls select city"
            formerr = true;
        } else {
            allerror.cityerr = ""
        }

        console.log(allerror,!allerror.nameerr); //jo string hoi to false rteurn  otherwise retun true
        setErrorData(allerror);

        if (!formerr) {
           setFormData({ name: '', dob: '', city: '' });
           setErrorData({});
           e.target.reset();
        }
        console.log(allerror,validated);
    }
    
    console.log(errordata,!errordata.nameerr && formdata.name);

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text"
                        name='name'
                        placeholder='Enter Name'
                        value={formdata.name}
                        onChange={handleChange}
                        isInvalid={!!errordata.nameerr}
                        isValid={!errordata.nameerr && formdata.name} //false && true  => true / true = true
                    />
                    <Form.Control.Feedback type="invalid">
                        {errordata?.nameerr}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="dob">
                    <Form.Label>Date Of Birth</Form.Label>
                    <Form.Control type="date"
                        name='dob'
                        value={formdata.dob}
                        onChange={handleChange}
                        isInvalid={!!errordata.doberr}
                        isValid={!errordata.doberr && formdata.dob}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errordata?.doberr}
                    </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="dob">
                    <Form.Label>City</Form.Label>
                    <Form.Select aria-label="city"
                        name='city'
                        value={formdata.city}
                        onChange={handleChange}
                        isInvalid={!!errordata.cityerr}
                        isValid={!errordata.cityerr && formdata.city}
                    >
                        <option value={''}>--Select City--</option>
                        <option value="surat">Surat</option>
                        <option value="vapi">Vapi</option>
                        <option value="rajkot">Rajkot</option>
                        <option value="ahemdabad">Ahemdabad</option>
                        <option value="morbi">Morbi</option>
                        <option value="bardoli">Bardoli</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                        {errordata?.cityerr}
                    </Form.Control.Feedback>
                </Form.Group>
                <Button type="submit">Submit form</Button>
            </Form>
        </Container>
    );
}

export default StudForm;