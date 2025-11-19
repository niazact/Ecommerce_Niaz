import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Table, Button, Image, Card, ListGroup } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { LinkContainer } from 'react-router-bootstrap';
import { useCreateProductMutation } from '../store/api/itemsApi';
import { useGetProductsQuery } from '../store/api/productsApi';
import Message from '../components/Message';
import ProductFilters from '../components/ProductFilters';
import Paginate from '../components/Paginate';
import { setPageSize } from '../store/slices/filtersSlice';



const ProductListScreen = () => {
    const API_MEDIA_URL = import.meta.env.VITE_APP_API_URL
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const [createProductById, { isLoading: isCreating, isError: isCreationError, error: creationError }] = useCreateProductMutation();
    const filters = useSelector((state) => state.filters);


    const handlePageSizeChange = (e) => {
        dispatch(setPageSize(Number(e.target.value)));
    };


    const {
        data: productsData,
        isLoading,
        isError,
        error,
        isFetching: productsFetching,
    } = useGetProductsQuery(filters);



    const [formData, setFormData] = useState({
        name: 'Item Name',
        description: 'Detail Description',
        brand: 'Brand',
        category: 'Category',
        price: 0,
        countInStock: 0,

    });


    const { results: products, pagination } = productsData || {};



    if (isLoading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading Poducts...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    Error loading Products: {error.data?.detail || 'Unknown error'}
                </div>
            </div>
        );
    }

    const handleCreateProduct = async (e) => {
        e.preventDefault();

        try {

            const result = await createProductById(formData).unwrap();
            //console.log('create product result ', result)
            navigate(`/products/update/${result._id}`);

        } catch (error) {
            console.error('Failed to Create Product :', error.data);

        }

    };


    return (

        <>

            {isCreating &&
                <div className="container text-center mt-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Product Creation in Progress...</p>
                </div>
            }

            {creationError && (
                <div className="alert alert-danger">
                    {Object.entries(creationError.data || {}).map(([key, value]) => (
                        <div key={key}>
                            <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                        </div>
                    ))}

                </div>
            )}

            <Row>
                <Col md={4} className='mb-3'>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <ProductFilters filters={filters} />
                        </ListGroup.Item>
                    </ListGroup>
                </Col>


                <Col md={8} >
                    <Row className='mt-2'>
                        <Col md={12} className='text-justify-right'>
                            <form method='POST' onSubmit={handleCreateProduct}>
                                <Button type='submit' className='btn btn-primary my-3' >

                                    <i className='fas fa-plus' > </i> Create Product
                                </Button>
                            </form>
                        </Col>
                    </Row>

                    {
                        <Row>
                            <Table striped responsive className='table-sm table-hover table-active'>
                                <thead >
                                    <tr >
                                        <th> Image </th>
                                        <th> Id </th>
                                        <th> Name </th>
                                        <th> Price </th>
                                        <th> Category</th>
                                        <th> Brand </th>
                                        <th> Stock</th>
                                        <th>  </th>


                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product._id}>
                                            <td> <Image src={product.image} alt={product.name} fluid rounded width={50} height={50} /></td>
                                            <td> {product._id}</td>
                                            <td> {product.name}</td>
                                            <td> {product.price}</td>
                                            <td> {product.category}</td>
                                            <td> {product.brand}</td>

                                            <td> {product.countInStock}</td>

                                            <td> <LinkContainer to={`/products/update/${product._id}`}>
                                                <Button className='btn-sm' variant='light'>  <i className='fas fa-edit'> </i></Button>
                                            </LinkContainer></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Row>
                    }
                    <Row>
                        <ListGroup.Item>
                            <Paginate pagination={pagination} />
                        </ListGroup.Item>
                    </Row>
                </Col>

            </Row>
        </>

    );
};

export default ProductListScreen;

/*

<Row>
                        <h1 > Product List </h1>

                    </Row>

                    


                     <Row>
                    <div className="products-section text-justify-right">
                        
                        {pagination && (
                            <div className="pagination-controls top">
                                <div className="pagination-info">
                                    Showing {products?.length} of {pagination.count} products
                                </div>
                                <div className="page-size-selector">
                                    <span>Show: </span>
                                    <select
                                        value={filters.pageSize}
                                        onChange={handlePageSizeChange}
                                    >
                                        <option value={12}>12</option>
                                        <option value={24}>24</option>
                                        <option value={48}>48</option>
                                    </select>
                                </div>
                            </div>
                        )}
                    </div>
                </Row>


                    */



