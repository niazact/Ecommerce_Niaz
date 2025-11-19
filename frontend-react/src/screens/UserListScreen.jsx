import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Table, Button,Image,Card } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { LinkContainer } from 'react-router-bootstrap';
import { useGetUsersQuery } from '../store/api/userApi';

import { useDeleteUserByIdMutation } from '../store/api/userApi';


const UserListScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const API_MEDIA_URL = import.meta.env.VITE_APP_API_URL 

     const [deleteById, { isLoading: isDeleting }] = useDeleteUserByIdMutation()

    //console.log(API_BASE_URL)

    // RTK Query automatically handles caching, loading, and error states
    const {
        data: users=[],
        isLoading,
        isError,
        error,
    } = useGetUsersQuery();

    console.log('users :', users)

    const handleDelete = async (userId) => {
            try {
                await deleteById(userId).unwrap();
                console.log('User Deleted',userId);
               // alert('Your account has been deleted successfully.');
                
            } catch (error) {
                console.error('Failed to delete account:', error);
                alert('Failed to delete account. Please try again.');
            }
        };

        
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


    if (isDeleting) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Deleting User is Progress...</p>
            </div>
        );
    }
    
    return (

        <>
            <h1 className='mt-1'> Users </h1>
            {
                <Row>
                    <Table striped responsive className='table-sm table-hover table-active'>
                        <thead >
                            <tr >
                                <th> Id</th>
                                <th> email Id</th>
                                <th> Name </th>
                                <th> Admin </th>
                                <th>  </th>


                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td> <Image  src={`${API_MEDIA_URL}${user.photo}`} alt={user.name} fluid rounded  width={50} height={50}/></td>
                                    <td> {user.email}</td>
                                    <td> {user.username}</td>
                                    <td> {user.is_staff ? ( <i className='fas fa-check' style={{color:'green'}}>  </i>) 
                                                       : ( <i className='fas fa-check' style={{color:'red'}}> </i>)}</td>

                                    <td> <LinkContainer to={`/users/edit/${user.id}`}>  
                                     <Button className='btn-sm' variant='light'>  <i className='fas fa-edit'> </i></Button>
                                    </LinkContainer></td>

                                    <td>   
                                     <Button className='btn-sm' variant='danger' 
                                      onClick={()=>{handleDelete(user.id)}}  >  
                                        <i className='fas fa-trash'> </i></Button>
                                     </td>
                                    
                                   
                                                                       

                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Row>
            }
        </>

    );
};

export default UserListScreen;


