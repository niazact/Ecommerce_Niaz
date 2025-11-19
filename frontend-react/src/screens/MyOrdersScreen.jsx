import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Table ,Button} from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom';
import { useGetMyOrdersQuery } from '../store/api/orderApi';
import { LinkContainer } from 'react-router-bootstrap';


const MyOrdersScreen = ({userId}) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
   

    
    // RTK Query automatically handles caching, loading, and error states

            const {
                data: orders = [],
                isLoading,
                isError,
                error,
            } = useGetMyOrdersQuery(userId);

      



    if (isLoading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading Orders...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    Error loading Orders: {error.data?.detail || 'Unknown error'}
                </div>
            </div>
        );
    }
    
   

    return (

        <>
              
            <h1> My Orders </h1>
         
                <Row>
                    <Table striped responsive className='table-sm table-hover table-active'>
                        <thead>
                            <tr>
                                <th> Id</th>
                                <th> Date</th>
                                <th> Total</th>
                                <th> Paid</th>
                                <th> Delivered</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id}>
                                    <td> {order._id}</td>
                                    <td> {order.createdAt.substring(0, 10)}</td>
                                    <td> {order.totalPrice}</td>
                                    <td> {order.isPaid ? order.paidAt.substring(0, 10) : <i className='fas fa-times' style={{ color: 'red' }}> </i>}</td>
                                    <td> {order.isDelivered ? order.deliveredAt.substring(0, 10) : <i className='fas fa-times' style={{ color: 'red' }}> </i>}</td>
                                    <td>
                                        <LinkContainer to={`/orders/${order._id}`} >
                                            <Button className='btn-outline'> Details </Button>
                                        </LinkContainer>
                                    </td>
                                </tr>


                            ))}

                        </tbody>


                    </Table>


                </Row>
        

                     
        </>

    );
};

export default MyOrdersScreen;


