import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useGetProductQuery } from '../store/api/productsApi';
import { useGetUserQuery } from '../store/api/authApi';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom'
import { addItem } from '../store/slices/cartSlice';
import { Row, Col, Image, ListGroup, Button, ListGroupItem, Card ,Form} from 'react-bootstrap'
import Rating from '../components/Rating'
import Loader from '../components/Loader' 
import Message from '../components/Message' 

const ProductScreen = () => {

    const dispatch = useDispatch()
    const params = useParams()
    const navigate = useNavigate() 

    const {
            data: product = {},
            isLoading,
            isError,
            error,
        } = useGetProductQuery(params.id);
    
           

    const [qty,setQty]=useState(1)


    function handleAddItem(e) {
                e.preventDefault()
                let obj={...product,qty:qty}
                dispatch(addItem(obj))
                navigate('/')
    }

    return (
        <>
            <Link to='/' className='btn btn-light my-3'>  Go Back </Link>
            {isLoading ? <Loader />
                :isError ? <Message variant="danger"> {error}</Message>
                    :
                    ( <Row >
                        <Col md={6} >
                            <Image src={product.image} alt={product.name} fluid />
                        </Col>

                        <Col md={3} className='solid-border' >
                            <ListGroup variant='flush'>
                                <ListGroup.Item >
                                    <h4> {product.name}</h4>
                                </ListGroup.Item>
                                <div className='hr-solid-line' />

                                <ListGroup.Item >

                                    <Rating rating={product.rating} text={product.numReviews} color={'#C5E129'} />

                                </ListGroup.Item>
                                <div className='hr-solid-line' />

                                <ListGroup.Item >
                                    Price: ${product.price}
                                </ListGroup.Item>
                                <div className='hr-solid-line' />
                                <ListGroup.Item >
                                    <strong>Description :</strong> {product.description}
                                </ListGroup.Item>

                            </ListGroup>

                        </Col>
                        <Col md={3}>
                            <Card >

                                <div className='hr-solid-line' />
                                <ListGroup variant='flush'>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col> Price : </Col>
                                            <Col> <strong> {product.price}</strong></Col>
                                        </Row>

                                    </ListGroup.Item>
                                    <div className='hr-solid-line' />

                                    <ListGroup.Item>
                                        <Row>
                                            <Col> Stock : </Col>
                                            <Col> <strong> {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</strong></Col>
                                        </Row>

                                    </ListGroup.Item>
                                    <div className='hr-solid-line' />

                                    {
                                        product.countInStock >0 && (
                                        <ListGroup.Item>
                                        <Row>
                                            <Col> Qty : </Col>
                                            <Col xs='auto'  >  
                                            <Form.Control as='select' 
                                                value={qty} 
                                                onChange={(e)=> setQty(Number(e.target.value))} >
                                                  {
                                                    [...Array(product.countInStock).keys()]
                                                        .map((x) =>  (
                                                            <option key={x+1} value={x+1}>
                                                                {x+1} 
                                                            </option>
                                                        ))                
                                                  }                                                                                     )
                                                                                                   


                                            </Form.Control>
                                            
                                            </Col>
                                        </Row>
                                        </ListGroup.Item>
                                        )
                                    }


                                    <ListGroup.Item>
                                        <Row>
                                            <form onSubmit={handleAddItem}> 
                                            <button className='btn btn-primary'
                                                disabled={product.countInStock <= 0 ? true : false}
                                                type='submit' >
                                                Add To Cart  </button>
                                                </form>
                                        </Row>

                                    </ListGroup.Item>
                                    <div className='hr-solid-line' />

                                </ListGroup>
                            </Card>

                        </Col>

                    </Row>)
            }

        </>
    )
}

export default ProductScreen
