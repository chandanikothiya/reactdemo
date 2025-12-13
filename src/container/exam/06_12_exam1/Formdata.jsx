import React, { useState } from 'react';

// let fdata = [];

function Formdata(props) {

    const [name, setName] = useState('');
    const [dob, setDOB] = useState('');
    const [city, setCity] = useState('');
    const [nameerr, setNameErr] = useState('');
    const [doberr, setDobErr] = useState('');
    const[cityerr,setCityErr] = useState('');

    let ferr = false;
    // console.log(name,dob,city);

    function handleSubmit() {
        
        event.preventDefault();
        console.log(name === "", isNaN(name));

        if (name === "" || isNaN(name)) {
            setNameErr("Pls Enter Valid Name");
            // document.querySelector("#nerr").innerHTML = "Pls Enter Valid Name";
            ferr = true;
        } else {
            // document.querySelector("#nerr").innerHTML = "";\
            setNameErr("");
        }

        const dobdate = new Date(dob);
        const cdate = new Date();

        if (dob === "") {
            setDobErr("Pls Select Date");
            ferr = true;
        } else if (dobdate > cdate) {
            setDobErr("Pls Select Past Date");
            ferr = true;
        } else {
            setDobErr("");
        }

        if (city === "0" || city === "") {
            setCityErr("Pls Select City");
            ferr = true;
        } else {
            setCityErr("");
        }
        // console.log(data);
        if (!ferr) {

            const obj = {
                name: name,
                dob: dob,
                city: city
            }
            setFData(obj);

            setName("");
            setDOB("");
            setCity("");
            console.log(name);
        }
       
    }

    return (

        <div>
            <form className='formdata' onSubmit={handleSubmit}>
                <h2>Form</h2>
                <label>Name:</label>
                <input type='text' placeholder='Enter Name' id='ninput' value={name} onChange={(e) => setName(e.target.value)}></input>
                <span id='nerr'>
                    {
                        name == "" ? nameerr : ""
                    }
                </span>

                <label>DOB</label>
                <input type="date" id="dinput" value={dob}  onChange={(e) => setDOB(e.target.value)} />
                <span>
                    {
                        doberr !== "" ? doberr : ""
                    }
                </span>

                <label>City</label>
                <select id='cinput' onChange={(e) => setCity(e.target.value)} value={city}>
                    <option value={0}>--Select City--</option>
                    <option value="surat">Surat</option>
                    <option value="vapi">Vapi</option>
                    <option value="rajkot">Rajkot</option>
                    <option value="ahemdabad">Ahemdabad</option>
                    <option value="morbi">Morbi</option>
                    <option value="bardoli">Bardoli</option>
                </select>
                <span>
                    { 
                        cityerr !== "" ? cityerr : ""
                    }
                </span>

                <input type="submit" value="Submit" id='fdbtn' />
            </form>

            <div className='formdtable'>
                <table border={3} >
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Date Of Birth</th>
                            <th>City</th>
                        </tr>
                    </thead>
                    <tbody id='tbody'>
                        <tr>
                            <th>{name}</th>
                            <th>{dob}</th>
                            <th>{city}</th>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Formdata;