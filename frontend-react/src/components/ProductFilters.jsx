import React, { useState } from 'react';
import '../../src/assets/ProductFilters.css';
import { useDispatch } from 'react-redux';
import { resetFilters, setNewFilters, } from '../store/slices/filtersSlice';
import { Row, Col, Card, ListGroup } from 'react-bootstrap';

const ProductFilters = ({ filters }) => {

  const dispatch = useDispatch();

  const [name, setName] = useState(filters.name || '')
  const [category, setCategory] = useState(filters.category || '')
  const [max_Price, setMaxPrice] = useState(filters.max_Price || '')
  const [min_Price, setMinPrice] = useState(filters.min_Price || '')
  const [inStock, setInStock] = useState(filters.inStock || '')

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleMinPriceChange = (e) => {
    setMinPrice(e.target.value);
  };

  const handleMaxPriceChange = (e) => {
    setMaxPrice(e.target.value);
  };

  const handleInStockChange = (e) => {
    setInStock(e.target.value);
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
  };

  const handleNewFilters = () => {
    const newFilters = { name, category, max_Price, min_Price, inStock }
    dispatch(setNewFilters(newFilters));
  };



  return (
    <>

      <ListGroup.Item>
        <Row mb={1}> 
          <h4> Filters </h4>
        </Row>
      </ListGroup.Item>

      <ListGroup.Item>
        <div className="filter-group ">
          <span style={{width:'80px'}}> Name. </span>
         
          <input
            
            type="text"
            value={name}
            onChange={handleNameChange} />
        </div>

      </ListGroup.Item>

      <ListGroup.Item>

        <div className="filter-group  ">
             <span style={{width:'80px'}}> Category </span>
          <input
           type="text"
            value={category}
            onChange={handleCategoryChange} />
        </div>

      </ListGroup.Item>

      <ListGroup.Item>
        <div className="filter-group  ">
            <span style={{width:'80px'}}> Min.Price </span>
          <input
           type="number"
            value={min_Price}
            min="1"
            step="5"
            onChange={handleMinPriceChange}
          />
        </div>
      </ListGroup.Item>

      <ListGroup.Item>
        <div className="filter-group">
           <span style={{width:'80px'}}> Max.Price </span>
          <input
         
            type="number"
            value={max_Price}
            min="1"
            step="5"
            onChange={handleMaxPriceChange}
          />
        </div>
      </ListGroup.Item>




      <ListGroup.Item>
        {/* Stock Status Filter */}
        <div className="filter-group mb-1">
          <span>Stock Status</span>
          <select
            value={inStock}
            onChange={handleInStockChange}
            name='inStock'
          >
            <option value="">All</option>
            <option value="true">In Stock</option>
            <option value="false">Out of Stock</option>
          </select>
        </div>

      </ListGroup.Item>

      <ListGroup.Item>

        {/* Apply Filters */}
        <button
          onClick={handleNewFilters}
          className="btn btn-outline-success w-100"
        >
          <i className="fas fa-arrow-clockwise me-2"></i>
          Apply Filters
        </button>

      </ListGroup.Item>


      <ListGroup.Item>

        {/* Reset Filters Button */}
        <button
          onClick={handleResetFilters}
          className="btn btn-outline-danger w-100"
        >
          <i className="fas fa-arrow-clockwise me-2"></i>
          Reset Filters
        </button>

      </ListGroup.Item>

    </>

  );
};

export default ProductFilters;


