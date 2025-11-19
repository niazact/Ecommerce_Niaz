import React, { useState, useEffect } from 'react'
import { Form, Button, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import FormContainer from '../components/FormContainer'
import CheckoutSteps from '../components/CheckoutSteps'
import { savePaymentMethod } from '../store/slices/cartSlice'


function PaymentScreen() {

    const cart = useSelector(state => state.cart)
    const { shippingAddress } = cart

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [paymentMethod, setPaymentMethod] = useState(cart.paymentMethod)

    const handlePaymentMethodChange = (e) => {
        setPaymentMethod(e.target.value);
         navigate('/admin/users')
    };

    if (!shippingAddress.address) {
        navigate('/shipping')
    }

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(savePaymentMethod(paymentMethod))
        navigate('/placeorder')
    }

    return (
        <>
            <CheckoutSteps s1='1' s2='1' s3='1' />
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card mt-5">
                        <div className="card-body">
                            <h4 className="card-title text-center">Select Method</h4>

                            <Form onSubmit={submitHandler}>
                                <Form.Group>

                                    <Col md={8} className='my-6' >
                                        <Form.Check
                                            type='radio'
                                            label='PayPal'
                                            id='PayPal'
                                            name='paymentMethod'
                                            value='PayPal'
                                            checked={paymentMethod === 'PayPal'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        >
                                        </Form.Check>

                                        <Form.Check
                                            type='radio'
                                            label='Credit Card'
                                            id='CreditCard'
                                            name='paymentMethod'
                                            value='CreditCard'
                                            checked={paymentMethod === 'CreditCard'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        >
                                        </Form.Check>




                                    </Col>
                                </Form.Group>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 my-4"
                                >
                                    Continue
                                </button>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default PaymentScreen


