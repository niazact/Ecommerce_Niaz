import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, ListGroup, Image, ListGroupItem, Form, Button ,Card} from 'react-bootstrap'
import Message from '../components/Message';
import { Link, useNavigate } from 'react-router-dom'
import { addItem ,deleteItem} from '../store/slices/cartSlice';


const CartScreen = ({match,location,history}) => {

    const { cartItems } = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const navigate=useNavigate() 
    console.log('cart items', cartItems)

    function handleAddItem(e, product) {
        e.preventDefault()
        let obj = { ...product, qty: Number(e.target.value) }
        dispatch(addItem(obj))
    }

    function handleDeleteItem(e, pid) {
       
        dispatch(deleteItem(pid))
    }

    function handleCheckOut(e) {
        
       navigate('/shipping')
      // history.push('/login?redirect=shipping')
    }

    return (
        <>
            <Row>

                <Col md={8}>
                    <h1> Shopping Cart </h1>
                    {cartItems.length === 0 ? (<div> <Message variant='info'>
                        Your Cart Is Empty <Link to='/'> Go Back </Link>
                    </Message>

                    </div>
                    )
                        : (
                            <ListGroup>
                                {cartItems.map(product => (
                                    <ListGroup.Item key={product._id} >
                                        <Row>

                                            <Col md={2}>
                                                <Image src={product.image}
                                                    alt={product.name} fluid rounded />
                                            </Col>
                                            <Col md={3}>

                                                <Link to={`/products/${product._id}`}>   {product.name}  </Link>

                                            </Col>
                                            <Col md={2}>
                                                ${product.price}

                                            </Col>
                                            <Col md={3}>
                                                <Form.Control as='select'
                                                    value={product.qty}
                                                    onChange={(event) => handleAddItem(event, product)} >
                                                    {
                                                        [...Array(product.countInStock).keys()]
                                                            .map((x) => (
                                                                <option key={x + 1} value={x + 1}>
                                                                    {x + 1}
                                                                </option>
                                                            ))
                                                    }                                                                                     )
                                                </Form.Control>

                                            </Col>
                                            <Col md={1}>
                                                <Button type='button'
                                                    variant='light'
                                                    onClick={(event) => handleDeleteItem(event, product._id)}>
                                                    <i className='fas fa-trash'></i>
                                                </Button>

                                            </Col>

                                        </Row>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        )

                    }
                </Col>
                <Col md={4}>

                    <Card>
                        <ListGroup>

                            <ListGroup.Item>
                                <h3> Cart Summary </h3>
                                <h4> ({cartItems.reduce((acc,item)=>acc + item.qty,0)}) --- 
                                ${cartItems.reduce((acc,item)=>(acc+item.qty*item.price),0)}  </h4>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Button type='button' 
                                        className='btn btn-block'
                                        disabled={cartItems.length===0}
                                        onClick={handleCheckOut}> 
                                    Proceed To Checkout
                                </Button>
                            </ListGroup.Item>

                        </ListGroup>

                    </Card>
                </Col>
            </Row>

        </>
    )
}

export default CartScreen