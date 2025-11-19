import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Form, Card, Image } from 'react-bootstrap';
import { useGetItemByIdQuery, useUpdateItemByIdMutation, useDeleteProductByIdMutation } from '../store/api/itemsApi';
import MyOrdersScreen from './MyOrdersScreen';


const ProductUpdateScreen = () => {

    const navigate = useNavigate();
    const params = useParams()
    const [preview, setPreview] = useState(null);

    // console.log('parameter ', params.id)


    const {
        data: product = {},
        isLoading,
        isError,
        isSuccess,
        error,
    } = useGetItemByIdQuery(params.id);

    const avatarStyle = {
        width: 130, // Width of the avatar
        height: 130, // Height of the avatar
        borderRadius: "50%", // Makes the image circular
        objectFit: "cover", // Ensures the image fits within the circle
        border: "2px solid #182c1eff", // Optional border
    }

    // console.log('product :',product)    

    const [updateItemById, { isLoading: isUpdating }] = useUpdateItemByIdMutation();
    const [deleteProductById, { isLoading: isDeleting, error: deletingError }] = useDeleteProductByIdMutation();

    const [activeTab, setActiveTab] = useState('details');

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        image: null,
        brand: '',
        category: '',
        price: '',
        countInStock: 0,

    });

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Initialize form data when user details is loaded

    useEffect(() => {
        if (product) {

            setFormData({
                id: product._id || '',
                name: product.name || '',
                description: product.description || '',
                image: product.image || null,
                brand: product.brand || '',
                category: product.category || '',
                price: product.price || '',
                countInStock: product.countInStock || '',
            });
            setPreview(product.image ? `${product.image}?t=${Date.now()}` : null);
        }
    }, [product]);

    useEffect(() => {
        return () => {
            if (preview && preview.startsWith('blob:')) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);


    const handleFileChange = (e) => {
        const file = e.target.files[0];
        //console.log('file',file)
        if (file && !['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
            alert('Please select a valid image file (JPEG, PNG, or GIF).');
            return;
        }
        setFormData({ ...formData, image: file });
        setPreview(file ? URL.createObjectURL(file) : null);
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price) {
            alert('Please fill in all required fields');
            return

        }
        if (formData.price < 0 || formData.stock < 0) {
            alert('Price and stock must be non-negative.');
            return

        }

        try {

            const productData = new FormData();

            if (formData.name !== product.name) productData.append('name', formData.name);
            if (formData.description !== product.description) productData.append('description', formData.description);
            if (formData.brand !== product.brand) productData.append('brand', formData.brand);
            if (formData.category !== product.category) productData.append('category', formData.category);
            if (formData.price !== product.price) productData.append('price', formData.price);
            if (formData.countInStock !== product.countInStock) productData.append('countInStock', formData.countInStock);
            if (formData.image) productData.append('image', formData.image);


            //console.log('*****form data *****', productData)
            const response = await updateItemById({ formData: productData, id: params.id }).unwrap();
            alert(`Product updated successfully! Product ID: ${response._id}`)

            navigate('/admin/products');

        } catch (err) {
            console.error('Product Updation failed:', err);
            alert(`Error: ${err.data ? JSON.stringify(err.data) : 'Failed to Update product'}`);
        }
    }

    const handleDeleteAccount = async () => {
        try {
            await deleteProductById(params.id).unwrap();
            navigate('/admin/products');
        } catch (error) {
            console.error('Failed to delete account:', error.data?.detail);
            alert(error.data?.detail);
        }
    }

    return (
        <>

            <Link to='/admin/products' > Go Back  </Link>
            <div className="mt-4">
                <div className="row">
                    <div className="col-md-3">
                        <div className="card">
                            <div className="card-body">
                                <div className="text-center mb-4">
                                    <div >

                                        <img src={product.image} alt={product.name} style={avatarStyle} />
                                    </div>

                                </div>

                                <nav className="nav flex-column">

                                    <button
                                        className={`nav-link text-start ${activeTab === 'details' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('details')}
                                    >
                                        <i className="bi bi-person me-2"></i>
                                        Detail Information
                                    </button>

                                    <button
                                        className={`nav-link text-start text-danger ${activeTab === 'danger' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('danger')}
                                    >
                                        <i className="bi bi-exclamation-triangle me-2"></i>
                                        Danger Zone
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-9">
                        <div className="card">
                            <div className="card-body">
                                {activeTab === 'details' && (
                                    <div>
                                        <h4 className="card-title">Product Detail Information</h4>

                                        <h1>Edit Product #{params.id}</h1>


                                        <form onSubmit={handleSubmit}>
                                            <div className="row">
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Name *</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <hr />
                                            <h6>Additional Information</h6>

                                            <div className="row">

                                                <div className="col-md-12 mb-6">

                                                    <textarea
                                                        className="form-control"
                                                        name="description"
                                                        rows='4'
                                                        value={formData.description}
                                                        onChange={handleChange} />
                                                </div>



                                            </div>

                                            <div className='row'>

                                                <div className="col-md-6 mb-3" >
                                                    <label>Image (optional)</label>
                                                    <input
                                                        type="file"

                                                        accept="image/jpeg,image/png,image/gif"
                                                        onChange={handleFileChange}
                                                        style={{ marginTop: '5px' }} />

                                                </div>

                                                {preview ? (
                                                    <div className="col-md-6 mb-3" >
                                                        <img
                                                            src={preview}
                                                            alt="Preview"
                                                            style={{ width: '150px', height: '100px', objectFit: 'cover', marginBottom: '10px' }}
                                                            onError={(e) => {
                                                                console.error('Image preview error:', e, 'URL:', preview);
                                                                e.target.src = 'https://via.placeholder.com/100';
                                                            }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <p>No image set</p>
                                                )}

                                            </div>

                                            <div className="row">
                                                <div className="col-md-6 mb-6">
                                                    <label className="form-label">Category</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="category"
                                                        value={formData.category}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-4">
                                                    <label className="form-label">Brand</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="brand"
                                                        value={formData.brand}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                            </div>

                                            <div className="row">
                                                <div className="col-md-6 mb-6">
                                                    <label className="form-label">Price</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        name="price"
                                                        value={formData.price}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-4">
                                                    <label className="form-label">Stock</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        name="countInStock"
                                                        value={formData.countInStock}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                            </div>

                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                                disabled={isUpdating}
                                            >
                                                {isUpdating ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" />
                                                        Updating...
                                                    </>
                                                ) : (
                                                    'Update details'
                                                )}
                                            </button>
                                        </form>
                                    </div>
                                )}


                                {activeTab === 'danger' && (
                                    <div>
                                        <h4 className="card-title text-danger">Danger Zone</h4>
                                        <p className="text-muted">Permanent actions that cannot be undone</p>

                                        <div className="card border-danger">
                                            <div className="card-body">
                                                <h6 className="text-danger">Delete Product</h6>
                                                <p className="text-muted">
                                                    Once you delete the Product, there is no going back. Please be certain.
                                                </p>

                                                {!showDeleteConfirm ? (
                                                    <button
                                                        className="btn btn-outline-danger"
                                                        onClick={() => setShowDeleteConfirm(true)}
                                                    >
                                                        Delete My Account
                                                    </button>
                                                ) : (
                                                    <div>
                                                        <p className="text-danger fw-bold">
                                                            Are you sure you want to delete Product? This action cannot be undone.
                                                        </p>
                                                        <div className="d-flex gap-2">
                                                            <button
                                                                className="btn btn-danger"
                                                                onClick={handleDeleteAccount}
                                                                disabled={isDeleting}
                                                            >
                                                                {isDeleting ? (
                                                                    <>
                                                                        <span className="spinner-border spinner-border-sm me-2" />
                                                                        Deleting...
                                                                    </>
                                                                ) : (
                                                                    'Yes, Delete My Account'
                                                                )}
                                                            </button>
                                                            <button
                                                                className="btn btn-outline-secondary"
                                                                onClick={() => setShowDeleteConfirm(false)}
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductUpdateScreen;