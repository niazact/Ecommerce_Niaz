import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import CheckoutSteps from '../components/CheckoutSteps';
import { Button, Row, Col, Card, ListGroup, Image } from 'react-bootstrap';
import Message from '../components/Message';
import { useAddOrderMutation } from '../store/api/orderApi';
import { clearCart } from '../store/slices/cartSlice';



const PlaceOrderScreen = () => {

    const cart = useSelector(state => state.cart)
    const itemsPrice = cart.cartItems.reduce((acc, item) => acc + (Number(item.qty) * Number(item.price)), 0).toFixed(2)
    const shippingPrice = (itemsPrice > 100 ? 0 : 10).toFixed(2)
    const taxPrice = (itemsPrice * .082).toFixed(2)
    const totalPrice = (Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice)).toFixed(2)

    const [createOrder, { isLoading, error, isSuccess,isError }] = useAddOrderMutation();
    const navigate=useNavigate() 
    const dispatch= useDispatch()


    useEffect(() => {
        if (isSuccess) {
            dispatch(clearCart())
          
        }
    }, [isSuccess, navigate]);


    const handlePlaceOrder = async (e) => {

        try {

            const orderData = {
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: itemsPrice,
                shippingPrice: shippingPrice,
                taxPrice: taxPrice,
                totalPrice: totalPrice
            }

            console.log(orderData)
            const response = await createOrder(orderData).unwrap();
            const orderId=response._id
            console.log('order Created data ',response)
            navigate(`/orders/${orderId}`);

        } catch (err) {
            console.error('order Creation failed:', err);
        }
    }

    return (

        <>
            <CheckoutSteps s1='1' s2='1' s3='1' s4='1' />

            <Row>


                {error && (
                    <div className="alert alert-danger">
                        {Object.entries(error.data || {}).map(([key, value]) => (
                            <div key={key}>
                                <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                            </div>
                        ))}
                    </div>
                )}

                  {isError &&
                                <ListGroup.Item>
                                    <Message variant='danger'> {error} </Message>
                                </ListGroup.Item>

                            }



                <Col md={8}>

                    <ListGroup variant='flush'>

                        <ListGroup.Item>
                            <h4 > Shipping Details </h4>
                            <p>

                                {cart.shippingAddress.address} ,
                                {cart.shippingAddress.city} ,{'  '}
                                {cart.shippingAddress.postalcode} ,
                                {'  '}
                                {cart.shippingAddress.country}

                            </p>
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <h4> Payment Method </h4>
                            <p>
                                {cart.paymentMethod}
                            </p>
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <h5 > Order Items </h5>
                            {cart.cartItems.length === 0 ? (<Message variant='info' > Your cart is empty... </Message>) :
                                (<Card>
                                    <ListGroup variant='flush'>
                                        {cart.cartItems.map((item) => (

                                            <ListGroup.Item key={item._id}>
                                                <Row>
                                                    <Col md={2}>
                                                        <Image src={item.image} alt={item.name} fluid rounded />
                                                    </Col>
                                                    <Col md={6}>
                                                        <Link to={`/products/${item._id}`}> {item.name}  </Link>
                                                    </Col>

                                                    <Col md={1}>
                                                        {item.qty}
                                                    </Col>

                                                    <Col md={3}>
                                                        {(Number(item.qty) * Number(item.price)).toFixed(2)}
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        ))}


                                    </ListGroup>
                                </Card>

                                )
                            }
                        </ListGroup.Item>


                    </ListGroup>

                </Col>
                <Col md='4'>
                    <Card>
                        <ListGroup variant='flush'>

                            <ListGroup.Item>
                                <h4> Order Summary </h4>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        Items :
                                    </Col>
                                    <Col>
                                        ${itemsPrice}
                                    </Col>

                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        Shipping :
                                    </Col>
                                    <Col>
                                        ${shippingPrice}
                                    </Col>

                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        Tax :
                                    </Col>
                                    <Col>
                                        ${taxPrice}
                                    </Col>

                                </Row>
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        Order Total :
                                    </Col>
                                    <Col>
                                        ${totalPrice}
                                    </Col>

                                </Row>
                            </ListGroup.Item>

                          

                            <ListGroup.Item>
                                <Row>
                                    <Button className='btn btn-block' type='button'
                                        onClick={handlePlaceOrder}> Place Order </Button>
                                </Row>
                            </ListGroup.Item>


                        </ListGroup>


                    </Card>
                </Col>
            </Row >
        </>

    )
}

export default PlaceOrderScreen