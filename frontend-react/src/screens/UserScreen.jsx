import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useGetUserByIdQuery, useUpdateUserByIdMutation, useChangePasswordByIdMutation,useDeleteUserByIdMutation } from '../store/api/userApi';
import MyOrdersScreen from './MyOrdersScreen';



const UserScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const params = useParams()
    
   // console.log('parameter ', params.id)
    
        const {
            data: userProfile = {},
            isLoading,
            isError,
            isSuccess,
            error,
        } = useGetUserByIdQuery(params.id);
    
   // console.log('userprofile :',userProfile)    

    const [updateUserById, { isLoading: isUpdating }] = useUpdateUserByIdMutation();
    const [deleteUserById, { isLoading: isDeleting }] = useDeleteUserByIdMutation();

    const [activeTab, setActiveTab] = useState('orders');
    const [formData, setFormData] = useState({
        username: '',
        phone: '',
        address: '',
        city: '',
        country: '',
        zipcode: '',
        date_of_birth: '',
        is_staff:false,
    });

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Initialize form data when user profile is loaded

    useEffect(() => {
        if (userProfile) {
           
            setFormData({
                id: userProfile.id || '',
                username: userProfile.username || '',
                phone: userProfile.phone || '',
                address: userProfile.address || '',
                city: userProfile.city || '',
                country: userProfile.country || '',
                zipcode: userProfile.zipcode || '',
                date_of_birth: userProfile.date_of_birth || '',
                is_staff :userProfile.is_staff || false,
            });
        }
    }, [userProfile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

     const handleChange_isStaff = (e) => {
        
        setFormData(prev => ({
            ...prev,
            is_staff: e.target.checked
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            formData.date_of_birth=formData.date_of_birth.substring(0,10)
            const result = await updateUserById(formData).unwrap();
            
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile. Please try again...Id:  ' + params.id);
        }
        navigate('/admin/users');
    };

    const handleDeleteAccount = async () => {
        try {
            await deleteUserById(params.id).unwrap();
            navigate('/admin/users');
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
                <p className="mt-2">Loading profile...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    Error loading profile: {error.data?.detail || 'Unknown error'}
                </div>
            </div>
        );
    }

    return (
        <>
         <Link to='/admin/users' className='btn btn-warning'> Go Back  </Link>
        <div className="mt-4">
            <div className="row">
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <div className="text-center mb-4">
                                <div className="avatar-placeholder bg-primary rounded-circle d-inline-flex align-items-center justify-content-center text-white mb-3"
                                    style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                                    {formData?.username?.charAt(0).toUpperCase()} - {formData?.id}
                                </div>
                                <h5>{formData?.username} - {formData?.id} </h5>
                                <p className="text-muted">{formData?.email}</p>
                            </div>

                            <nav className="nav flex-column">

                                 <button
                                    className={`nav-link text-start ${activeTab === 'orders' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('orders')}
                                >
                                    <i className="bi bi-person me-2"></i>
                                    My Orders
                                </button>


                                <button
                                    className={`nav-link text-start ${activeTab === 'profile' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('profile')}
                                >
                                    <i className="bi bi-person me-2"></i>
                                    Profile Information
                                </button>

                                
                                <button
                                    className={`nav-link text-start ${activeTab === 'password' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('password')}
                                >
                                    <i className="bi bi-shield-lock me-2"></i>
                                    Change Password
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
                            {activeTab === 'profile' && (
                                <div>
                                    <h4 className="card-title">Profile Information</h4>
                                    <p className="text-muted">Update your personal information</p>

                                    <form onSubmit={handleSubmit}>
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Username *</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="username"
                                                    value={formData.username}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">is Admin</label>
                                                    <input
                                                        type="checkbox"
                                                        className="form-control"
                                                        name="is_staff"
                                                        checked={formData.is_staff}
                                                        onChange={handleChange_isStaff}
                                                    />
                                                </div>

                                            
                                        </div>

                                      
                                        <hr />
                                        <h6>Additional Information</h6>

                                        <div className="row">


                                           
                                          


                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Phone</label>
                                                <input
                                                    type="tel"
                                                    className="form-control"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Date of Birth</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    name="date_of_birth"
                                                    value={formData.date_of_birth}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Address</label>
                                            <textarea
                                                className="form-control"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                rows="3"
                                            />
                                        </div>

                                        <div className="row">
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">City</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="city"
                                                    value={formData.city}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Country</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="country"
                                                    value={formData.country}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Postal Code</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="zipcode"
                                                    value={formData.zipcode}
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
                                                'Update Profile'
                                            )}
                                        </button>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'password' && (
                                <ChangePasswordTab />
                            )}

                            {activeTab === 'orders' && (
                                <MyOrdersScreen userId={userProfile.id} />
                            )}

                            {activeTab === 'danger' && (
                                <div>
                                    <h4 className="card-title text-danger">Danger Zone</h4>
                                    <p className="text-muted">Permanent actions that cannot be undone</p>

                                    <div className="card border-danger">
                                        <div className="card-body">
                                            <h6 className="text-danger">Delete Account</h6>
                                            <p className="text-muted">
                                                Once you delete your account, there is no going back. Please be certain.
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
                                                        Are you sure you want to delete your account? This action cannot be undone.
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

// Separate component for password change
const ChangePasswordTab = () => {

     const params = useParams() ;

    const [passwordData, setPasswordData] = useState({
        old_password: '',
        new_password: '',
        new_password2: '',
    });
    const [changePasswordById, { isLoading, error }] = useChangePasswordByIdMutation();

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value,
        });
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (passwordData.new_password !== passwordData.new_password2) {
            alert("New passwords don't match!");
            return;
        }

        try {
            console.log('change password params id',params.id)
            let data ={...passwordData,id :params.id }
            console.log('passwordData',data)

            await changePasswordById(data).unwrap();
            alert('Password changed successfully!');
            setPasswordData({
                old_password: '',
                new_password: '',
                new_password2: '',
            });
        } catch (error) {
            console.error('Failed to change password:', error);
        }
    };

    return (
        <div>
            <h4 className="card-title">Change Password</h4>
            <p className="text-muted">Update your password to keep your account secure</p>

            <form onSubmit={handlePasswordSubmit} className="max-width-500">
                {error && (
                    <div className="alert alert-danger">
                        {Object.entries(error.data || {}).map(([key, value]) => (
                            <div key={key}>
                                <strong>{key}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                            </div>
                        ))}
                    </div>
                )}

                <div className="mb-3">
                    <label className="form-label">Current Password *</label>
                    <input
                        type="password"
                        className="form-control"
                        name="old_password"
                        value={passwordData.old_password}
                        onChange={handlePasswordChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">New Password *</label>
                    <input
                        type="password"
                        className="form-control"
                        name="new_password"
                        value={passwordData.new_password}
                        onChange={handlePasswordChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Confirm New Password *</label>
                    <input
                        type="password"
                        className="form-control"
                        name="new_password2"
                        value={passwordData.new_password2}
                        onChange={handlePasswordChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" />
                            Changing Password...
                        </>
                    ) : (
                        'Change Password'
                    )}
                </button>
            </form>
        </div>
    );
};

export default UserScreen;