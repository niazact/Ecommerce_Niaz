import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, ListGroup, Card, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { useGetProductsQuery } from '../store/api/productsApi';
import Product from '../components/Product';
import ProductFilters from '../components/ProductFilters';
import Paginate from '../components/Paginate';
import {setPage,setPageSize} from '../store/slices/filtersSlice';

const HomeScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const filters = useSelector((state) => state.filters);
    
    const {
        data: productsData,
        isLoading: productsLoading,
        isError: productsError,
        isFetching: productsFetching,
    } = useGetProductsQuery(filters);

    const handlePageSizeChange = (e) => {
            dispatch(setPageSize(Number(e.target.value)));
        };
    

    if (productsLoading) return <div className="loading">Loading products...</div>;
    if (productsError) return <div className="error">Error loading products</div>;

    const { results: products, pagination } = productsData || {};

    console.log('filters fired', filters)

    return (

        <>
            <h1> Latest Products </h1>

            {/* Loading State */}
            {(productsLoading || productsFetching) && (
                <div className="loading">
                    <div className="loading-spinner"></div>
                    Loading products...
                </div>
            )}

            {products.length === 0 && !productsLoading && (
                <div className="empty-state">
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or upload some sample data.</p>
                </div>
            )}

            <Row>
                <Col md={4} className='mb-3'>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <ProductFilters filters={filters} />
                        </ListGroup.Item>
                        <ListGroup.Item>
                           <Paginate pagination={pagination}/>
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={8}>
                    

                    <Row>
                        {/* Products Section */}
                        {products.map(product => (
                            <div className="col-md-4 mb-1 " key={product._id}   >
                                <Product product={product} />
                            </div>
                        ))}
                    </Row>
                </Col>
            </Row >
        </>
    );
};

export default HomeScreen;

/*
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


