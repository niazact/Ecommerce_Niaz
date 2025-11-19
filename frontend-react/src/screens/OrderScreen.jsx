import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col, Card, ListGroup, Image } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useGetOrderByIdQuery, usePayOrderMutation } from '../store/api/orderApi';
import OrderPayment from '../components/OrderPayment';
import OrderDelivery from '../components/OrderDelivery';


const OrderScreen = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const params = useParams()

    console.log('parameter ', params.id)

    const {
        data: order = {},
        isLoading,
        isError,
        isSuccess,
        error,
    } = useGetOrderByIdQuery(params.id);


    useEffect(() => {
        if (isSuccess) {

            console.log('data loaded successfully ...')
            console.log('Order Screen :', order)
        }
    }, [isSuccess, navigate]);



    return (

        <>

            {isLoading ? <Loader />
                : isError ? <Message variant="danger"> {error}</Message>
                    : (

                        <Row>

                            <h3 className='my-2 text-align-center' > Order: {order._id} {' - Dated:   '} {order.createdAt} </h3>

                            <Col md={8}>

                                <ListGroup variant='flush'>

                                    <ListGroup.Item>
                                        <h4 > Shipping Details </h4>
                                        <p> <strong> Name : </strong> {order.user.username}</p>
                                        <strong> Email: </strong> {order.user.email}

                                        <p>

                                            {order.shippingAddress.address} ,
                                            {order.shippingAddress.city} ,{'  '}
                                            {order.shippingAddress.postalcode} ,
                                            {'  '}
                                            {order.shippingAddress.country}
                                        </p>
                                        {order.isDelivered ? (<Message variant='success'> Deilivered on {order.deliveredAt}</Message>)
                                            : (<Message variant='warning'> Not yet delivered </Message>)
                                        }
                                    </ListGroup.Item>

                                    <ListGroup.Item>
                                        <h4> Payment Method </h4>
                                        <p>
                                            {order.paymentMethod}
                                        </p>
                                        {order.isPaid ? (<Message variant='success'> Paid on {order.paidAt}</Message>)
                                            : (<Message variant='warning'> Not paid</Message>)
                                        }
                                    </ListGroup.Item>

                                    <ListGroup.Item>
                                        <h5 > Order Items </h5>
                                        {order.orderItems.length === 0 ? (<Message variant='info' > Your cart is empty... </Message>) :
                                            (<Card>
                                                <ListGroup variant='flush'>
                                                    {order.orderItems.map((item) => (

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
                                                    ${order.orderItems.reduce((acc, item) => acc + (Number(item.qty) * Number(item.price)), 0).toFixed(2)}
                                                </Col>

                                            </Row>
                                        </ListGroup.Item>

                                        <ListGroup.Item>
                                            <Row>
                                                <Col>
                                                    Shipping :
                                                </Col>
                                                <Col>
                                                    ${order.shippingPrice}
                                                </Col>

                                            </Row>
                                        </ListGroup.Item>

                                        <ListGroup.Item>
                                            <Row>
                                                <Col>
                                                    Tax :
                                                </Col>
                                                <Col>
                                                    ${order.taxPrice}
                                                </Col>

                                            </Row>
                                        </ListGroup.Item>

                                        <ListGroup.Item>
                                            <Row>
                                                <Col>
                                                    Order Total :
                                                </Col>
                                                <Col>
                                                    ${order.totalPrice}
                                                </Col>

                                            </Row>
                                        </ListGroup.Item>

                                        {!order.isPaid &&
                                            <ListGroup.Item>
                                                <Row>
                                                    <OrderPayment orderId={params.id} />
                                                </Row>
                                            </ListGroup.Item>
                                        }



                                        {order.isPaid ? (
                                                !order.isDelivered ?
                                                (
                                                <ListGroup.Item>
                                                    <Row>
                                                        <OrderDelivery orderId={params.id} />
                                                    </Row>
                                                </ListGroup.Item>) : (<div> </div>)) :( <div> </div>)
                                        
                                    }

                                    </ListGroup>






                                </Card>
                            </Col>


                        </Row >



                    )
            }
        </>

    )
}

export default OrderScreen