import React, { useState } from 'react'
import { Navbar, NavbarBrand, Nav, NavDropdown, Container, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { LinkContainer } from 'react-router-bootstrap'
import { Link } from 'react-router-dom'
import { logout } from '../store/slices/authSlice'
import { createSelector } from 'reselect';


const Header = () => {

    const count = useSelector(state => state.cart.cartItems.length)
    const { token, userInfo, name } = useSelector((state) => state.auth);

    const dispatch = useDispatch();

    const handleLogout = () => {

        dispatch(logout())
    }



    return (
        <>
            <header>
                <Navbar expand="lg" bg='dark' variant='dark' collapseOnSelect className='p-3 '>
                   
                        <LinkContainer Link to='/'>
                            <Navbar.Brand>React-Bootstrap</Navbar.Brand>
                        </LinkContainer>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto">
                                <LinkContainer Link to='/Cart' >
                                    <Nav.Link ><i className='fas fa-shopping-cart'> </i>Cart.. <span style={{ color: 'yellow' }}>[{count}]</span> </Nav.Link>
                                </LinkContainer>

                                {
                                    !name &&
                                    <LinkContainer Link to='/Register' >
                                        <Nav.Link ><i className='fas fa-user'> </i>Register</Nav.Link>
                                    </LinkContainer>
                                }

                                {
                                    !name ? (

                                        <LinkContainer Link to='/Login' >
                                            <Nav.Link ><i className='fas fa-user'> </i>Login</Nav.Link>
                                        </LinkContainer>


                                    )
                                        :
                                        (
                                            <NavDropdown title={name} id="username">
                                                <LinkContainer Link to='/profile' >
                                                    <NavDropdown.Item >Profile</NavDropdown.Item>
                                                </LinkContainer>

                                                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>

                                            </NavDropdown>
                                        )

                                }

                                <div className="d-flex">
                                    <div className="input-group me-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search products..."
                                        />
                                        <button className="btn btn-primary" type="button">
                                            <i className="fas fa-search"></i>
                                        </button>
                                    </div>
                                    </div>

                                    {userInfo.isAdmin && (
                                        <NavDropdown title="Admin" id="basic-nav-dropdown">

                                            <LinkContainer Link to='/admin/users' >
                                                <NavDropdown.Item >Users</NavDropdown.Item>
                                            </LinkContainer>
                                            <LinkContainer Link to='/admin/products' >
                                                <NavDropdown.Item >Products</NavDropdown.Item>
                                            </LinkContainer>

                                            <LinkContainer Link to='/admin/orders' >
                                                <NavDropdown.Item >Orders</NavDropdown.Item>
                                            </LinkContainer>




                                        </NavDropdown>)
                                    }
                            </Nav>
                        </Navbar.Collapse>
                    
                </Navbar>

            </header>


        </>

    )
}

export default Header