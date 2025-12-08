import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';


function Productfunc(props) {
    //1
    const [product, setProduct] = useState([]);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('');
    const [uniqueCategory, setUniqueCategory] = useState([]);
    const [changecat, setChangeCat] = useState('');
    let categories = [];

    const productData = async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        data.forEach(v => {
            if (!categories.includes(v.category)) {
                categories.push(v.category);
            }
        });
        console.log(uniqueCategory);
        setUniqueCategory(categories);
        setProduct(data);
        // setChangeCat(uniqueCategory[0])
    }
    console.log(uniqueCategory);

    useEffect(() => {
        //3
        productData()
    }, []);

    // console.log(product);
    console.log(search);
    console.log(sort);


    function FilterData() {
        // console.log(product);

        let filter = [];

        filter = product.filter((v) =>
            v.title.toLowerCase().includes(search.toLowerCase()) ||
            v.description.toLowerCase().includes(search.toLowerCase()) ||
            v.price.toString().includes(search)
        );

        if (sort === 'lh') {
            //in a and b we got 2 object so write a.price
            filter = filter.sort((a, b) => a.price - b.price);
        } else if (sort === 'hl') {
            filter = filter.sort((a, b) => b.price - a.price);
        } else if (sort === 'az') {
            filter = filter.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sort === 'za') {
            filter = filter.sort((a, b) => b.title.localeCompare(a.title));
        }

        console.log(uniqueCategory[0], changecat);

        if (changecat) {
            filter = filter.filter((v) =>
                v.category === changecat
            )
        }
        // } else {
        //     filter = filter.filter((v) =>
        //         v.category === uniqueCategory[0]
        //     )
        // }

        // filter = filter.filter((v) =>
        //     v.category === changecat
        // )

        console.log(filter, sort, changecat);
        return filter;
    }

    const searchdata = FilterData();

    console.log("uniqueCategory", uniqueCategory, changecat);

    //2,4
    return (
        <Container>
            <h2 style={{ textAlign: 'center', marginTop: '20px', marginBottom: '20px' }}>Product</h2>
            <Form>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1" style={{ display: 'flex', columnGap: '40px' }}>
                    <Form.Control type="email" placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

                    <Form.Select aria-label="Default select example" onChange={(e) => setSort(e.target.value)}>
                        <option value={0}>--Sort Product--</option>
                        <option value="lh">Price: Low to High</option>
                        <option value="hl">Price: High to Low</option>
                        <option value="az">Title: A to Z</option>
                        <option value="za">Title: Z to A</option>
                    </Form.Select>

                </Form.Group>
            </Form>

            <Tabs
                defaultActiveKey="all"
                id="uncontrolled-tab-example"
                className="mb-3"
                onSelect={(k) => setChangeCat(k)}
            >
                <Tab eventKey="all" title="All Product">
                </Tab>
                {
                    uniqueCategory.map((v, i) => (
                        <Tab eventKey={v} title={v}>
                        </Tab>
                    ))
                }
            </Tabs>

            {
                product.length === 0 ?
                    <h3>Loading...</h3> :
                    <Row>
                        {
                            searchdata.map((v) => {
                                return (
                                    <Col lg="4">
                                        <Card style={{ marginBottom: '20px' }}>
                                            <Card.Img variant="top" src={v.image} style={{ height: '200px', objectFit: 'contain' }} />
                                            <Card.Body>
                                                <Card.Title>
                                                    {
                                                        v.title.length > 20 ?
                                                            v.title.substring(0, 21) + "..." :
                                                            v.title
                                                    }
                                                </Card.Title>
                                                <Card.Text>
                                                    {v.price}
                                                </Card.Text>
                                                <Button variant="primary">Add To Cart</Button>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                )
                            })
                        }
                    </Row>
            }
        </Container>
    );
}

export default Productfunc;