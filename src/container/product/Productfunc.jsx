import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Pagination from 'react-bootstrap/Pagination';

function Productfunc(props) {
    //1
    const [product, setProduct] = useState([]);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('');
    const [uniqueCategory, setUniqueCategory] = useState([]);
    const [changecat, setChangeCat] = useState('all');
    const [cuurentpage, setCurrentPage] = useState(1);

    //pagination :- we need to first decide hoe many item display on 1 page,
    // then how many pages we need for pagination,then display page no in 
    // paginasion using Array.from({length:pages});

    let itemperpage = 5;
    let totalpages = Math.ceil(product.length / itemperpage);
    console.log(totalpages);

    // const x = Array.from("hello");
    // console.log(x);

    const displaypageno = Array.from({ length: totalpages });
    console.log(displaypageno);


    const productData = async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        let categories = [];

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
    // console.log(uniqueCategory);

    useEffect(() => {
        //3
        productData();
    }, []);

    // console.log(product);
    // console.log(search);
    // console.log(sort);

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

        console.log(uniqueCategory[changecat], changecat);

        if (changecat !== 'all') {
            filter = filter.filter((v) =>
                v.category === uniqueCategory[changecat]
            )
        }
        console.log(filter, sort, changecat);
        return filter;
    }

    const searchdata = FilterData();
    // console.log("uniqueCategory", uniqueCategory, changecat);

    function pagintedData() {
        const startindex = (cuurentpage - 1) * itemperpage;
        const endindex = startindex + itemperpage;

        // console.log(startindex,endindex,searchdata.slice(startindex,endindex));

        const pdata = searchdata.slice(startindex, endindex);
        return pdata;
    }

    function handlePrevious() {
        if (cuurentpage > 1) {
            setCurrentPage(cuurentpage - 1);
        }
    }

    function handleNext() {
        if (cuurentpage < displaypageno.length) {
            setCurrentPage(cuurentpage + 1)
        }
    }

    const pagedata = pagintedData();
    // console.log(pagedata);

    //2,4
    return (
        <Container>
            <h2 style={{ textAlign: 'center', marginTop: '20px', marginBottom: '20px' }}>Product</h2>
            <Form>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1" style={{ display: 'flex', columnGap: '40px' }}>
                    <Form.Control type="text" placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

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
                defaultActiveKey={changecat}
                id="uncontrolled-tab-example"
                className="mb-3"
                onSelect={(k) => setChangeCat(k)}
            >
                <Tab eventKey="all" title="All Product">
                </Tab>
                {
                    uniqueCategory.map((v, i) => (
                        <Tab eventKey={i} title={v}>
                        </Tab>
                    ))
                }
            </Tabs>

            {
                pagedata.length === 0 ?
                    <h3>Loading...</h3> :
                    <Row>
                        {
                            pagedata.map((v) => {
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

            <Pagination>
                <Pagination.Prev disabled={cuurentpage === 1} onClick={handlePrevious} />
                {
                    //use _ insted of v because we don not need v and we dont skip write v so use _
                    displaypageno.map((_, i) => (
                        <Pagination.Item onClick={() => setCurrentPage(i + 1)}>{i + 1}</Pagination.Item>
                    ))
                }
                <Pagination.Next disabled={cuurentpage === totalpages} onClick={handleNext} />
            </Pagination>
        </Container>
    );
}

export default Productfunc;