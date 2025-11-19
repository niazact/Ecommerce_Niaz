import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { useGetProductsQuery } from '../store/api/productsApi';
import { useGetUserQuery } from '../store/api/authApi';
import { logout } from '../store/slices/authSlice'
import Product from '../components/Product';


const HomeScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
 

    const [filters, setFilters] = useState({
        name: '',
        category: '',
        min_price: '',
        max_price: '',
        countInStock: '',
    });

    const [pagination, setPagination] = useState({
        current: 1,
        page_size: 10,
    });

    // RTK Query hooks
    const {
        data: productsData,
        error: productsError,
        isError ,
        isLoading,
        isFetching: productsFetching,
        refetch: refetchProducts,
    } = useGetProductsQuery({
        page: pagination.current,
        page_size: pagination.page_size,
        ...filters,
    });
    
    const products = productsData?.products || [];
    const paginationInfo = productsData?.pagination || {
        count: 0,
        total_pages: 0,
        current_page: 1,
    };

    // Filter handlers
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
        setPagination(prev => ({ ...prev, current: 1 }));
    };

    const handlePageChange = (newPage) => {
        setPagination(prev => ({ ...prev, current: newPage }));
    };

    const clearFilters = () => {
        setFilters({
            name: '',
            category: '',
            min_price: '',
            max_price: '',
            inStock: '',
        });
        setPagination(prev => ({ ...prev, current: 1 }));
    };

    // Error handling
    if (productsError) {
        return (
            <div className="App">
                <div className="container">
                    <div className="error-message">
                        <h2>Error Loading Data</h2>
                        <p>{productsError?.data?.error || 'Unknown error'}</p>
                        <button onClick={refetchProducts} className="retry-btn">
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }


    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    if (isLoading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading products...</p>
            </div>
        );
    }

    
    console.log ('filters fired',filters)

    return (

        <>
            <h1> Latest Products </h1>
            {/* Filters */}
            <Row>
                <div className="filters">
                    <div className="filter-group">
                        <input
                            type="text"
                            placeholder="Search by name"
                            value={filters.name}
                            onChange={(e) => handleFilterChange('name', e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <input
                            type="text"
                            placeholder="Search by category"
                            value={filters.category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <input
                            type="number"
                            placeholder="Min Price"
                            value={filters.min_price}
                            onChange={(e) => handleFilterChange('min_price', e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Max Price"
                            value={filters.max_price}
                            onChange={(e) => handleFilterChange('max_price', e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <select
                            value={filters.inStock}
                            onChange={(e) => handleFilterChange('countInStock', e.target.value)} >
                            <option value="">All</option>
                            <option value="1">In Stock</option>
                            <option value="0">Out of Stock</option>
                        </select>
                    </div>

                    <button onClick={clearFilters} className="clear-btn">
                        Clear Filters
                    </button>
                </div>

            </Row>
            <Row>

                {products.map(product => (
                    <Col sm={12} md={6} lg={4} xl={3} key={product._id}   >
                        <Product product={product} />
                    </Col>
                ))}
                
            </Row>

             
            {/* Empty State */}
            {products.length === 0 && !isLoading && (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try adjusting your filters or upload some sample data.</p>
              </div>
            )}

            {/* Pagination */}
            {products.length > 0 && (
              <div className="pagination">
                <button
                  disabled={pagination.current === 1}
                  onClick={() => handlePageChange(pagination.current - 1)}
                >
                  Previous
                </button>
                
                <span className="page-info">
                  Page {pagination.current} of {paginationInfo.total_pages}
                </span>
                
                <button
                  disabled={pagination.current === paginationInfo.total_pages}
                  onClick={() => handlePageChange(pagination.current + 1)}
                >
                  Next
                </button>
              </div>
            )}

        </>

    );
};

export default HomeScreen;

