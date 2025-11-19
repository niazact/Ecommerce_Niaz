import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col, Card, ListGroup, Image } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useDeliveryOrderMutation } from '../store/api/orderApi';

const OrderDelivery = ({ orderId }) => {

    const navigate = useNavigate()

    const [orderDelivery, { isLoading, error, isSuccess, isError }] = useDeliveryOrderMutation();

    useEffect(() => {
        if (isSuccess) {
            console.log('Ordered Delivered Successfully ...')
        }
    }, [isSuccess, navigate]);

    const handleDelivery = async (e) => {
        e.preventDefault();
        try {
            const response = await orderDelivery(orderId).unwrap();
            // Success is handled by the useEffect above
              navigate('/admin/users')

        } catch (err) {
            console.error('Order Delivery Failed:', err);
        }
    }
    return (
        <>
            {isLoading ? <Loader />
                : isError ? <Message variant="danger"> {error}</Message>
                    : (
                        <Button className='btn btn-block' type='button'
                            onClick={handleDelivery}> Process Delivery </Button>
                    )
            }
        </>

    )
}

export default OrderDelivery