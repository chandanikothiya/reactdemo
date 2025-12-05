import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function Productfunc(props) {
    //1
    const [product, setProduct] = useState([]);
    const [search, setSearch] = useState('');

    const productData = async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProduct(data);
    }

    useEffect(() => {
        //3
        productData()
    }, []);

    // console.log(product);
    console.log(search);
    let filter = ''

    function FilterData() {
       console.log(product);
       filter = product.filter((v) => v.title.toLowerCase().includes(search.toLowerCase()))
       console.log(filter);
    }

    FilterData();

    //2,4
    return (
        <Container>
            <h2 style={{ textAlign: 'center', marginTop: '20px', marginBottom: '20px' }}>Product</h2>
            <Form>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                    <Form.Label>Search Product</Form.Label>
                    <Form.Control type="email" placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />
                </Form.Group>
            </Form>
            {
                product.length === 0 ?
                    <h3>Loading...</h3> :
                    <Row>
                        {/* <Col lg="5">
                            <Form.Control type="text" placeholder="Search" />
                        </Col> */}

                        {
                            filter.map((v) => {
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