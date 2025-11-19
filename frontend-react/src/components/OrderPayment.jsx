import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col, Card, ListGroup, Image } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { usePayOrderMutation } from '../store/api/orderApi';

const OrderPayment = ({ orderId }) => {

    const navigate = useNavigate()

    const [orderPayment, { isLoading, error, isSuccess ,isError}] = usePayOrderMutation();

    useEffect(() => {
        if (isSuccess) {

            console.log('Paymenet Updated successfully ...')
            console.log('Order Screen :', orderPayment)
        }
    }, [isSuccess, navigate]);


    const handlePayment = async (e) => {
        e.preventDefault();

              

        try {
            const response = await orderPayment(orderId,'Direct Payment').unwrap();
            // Success is handled by the useEffect above
             console.log('Order Payment response:', response);
        } catch (err) {
            console.error('Order Payment failed:', err);
        }


    }

    return (
        <>

             {isLoading ? <Loader />
                : isError ? <Message variant="danger"> {error}</Message>
                    : (


            <Button className='btn btn-block' type='button'
                onClick={handlePayment}> Process Payment </Button>
                    )
                }


        </>

    )
}

export default OrderPayment