import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../store/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';



const ShippingScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { shippingAddress } = useSelector((state) => state.cart);

    const [formData, setFormData] = useState(shippingAddress) ;
        
   
                
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            dispatch(saveShippingAddress(formData));
            navigate('/payment')
           
        } catch (error) {
            console.error('Failed to update Address:', error);
            alert('Failed to update Addresse. Please try again.');
        }
       
    };

return (
  <> 
    
   <CheckoutSteps s1='1'  s2='1' />
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card mt-5">
            <div className="card-body">
              <h2 className="card-title text-center">Shipping Address</h2>
              
               <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Country</label>
                  <input
                    type="text"
                    className="form-control"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Postal Code</label>
                  <input
                    type="text"
                    className="form-control"
                    name="postalcode"
                    value={formData.postalcode}
                    onChange={handleChange}
                    required />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100" 
                  >
                  Continue
                </button>
              </form>
              
              
            </div>
          </div>
        </div>
      </div>
      </>
 
  );
};


export default ShippingScreen;