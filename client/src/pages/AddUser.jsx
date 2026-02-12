import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { validateUserForm, getFieldValidationClass, getErrorMessage } from "../utils/validation";
import { ArrowLeft, Upload, Person, Envelope, Telephone, GeoAlt, People, ToggleOn } from "react-bootstrap-icons";

export default function AddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Validate this field on blur
    const validation = validateUserForm({ ...form, [name]: e.target.value }, profile);
    setErrors(prev => ({ ...prev, [name]: validation.errors[name] || '' }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      
      setProfile(file);
      
      // Validate file
      const validation = validateUserForm(form, file);
      setErrors(prev => ({ ...prev, profile: validation.errors.profile || '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);
    
    // Validate entire form
    const validation = validateUserForm(form, profile);
    if (!validation.isValid) {
      setErrors(validation.errors);
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      Object.keys(form).forEach(k => data.append(k, form[k]));
      if (profile) data.append("profile", profile);

      const response = await API.post("/users", data);
      
      toast.success("User added successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Failed to add user";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-4 fade-in">
      <ToastContainer position="top-right" autoClose={3500} theme="colored" />
      
      <div className="d-flex align-items-center mb-4">
        <button 
          className="btn btn-outline-secondary me-3 rounded-circle p-2"
          onClick={() => navigate("/")}
          title="Back to Users"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="mb-0 fw-bold text-gradient">Add New User</h2>
          <p className="text-muted mb-0">Create a new user profile</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="card border-0 shadow-soft">
        <div className="card-body p-4 p-lg-5">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* First Name */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <Person size={16} />
                  First Name *
                </label>
                <input
                  type="text"
                  className={`form-control ${getFieldValidationClass('firstName', errors, touched)}`}
                  name="firstName"
                  placeholder="Enter first name"
                  value={form.firstName || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  required
                />
                <div className="invalid-feedback">
                  {getErrorMessage('firstName', errors, touched)}
                </div>
              </div>

              {/* Last Name */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <Person size={16} />
                  Last Name *
                </label>
                <input
                  type="text"
                  className={`form-control ${getFieldValidationClass('lastName', errors, touched)}`}
                  name="lastName"
                  placeholder="Enter last name"
                  value={form.lastName || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  required
                />
                <div className="invalid-feedback">
                  {getErrorMessage('lastName', errors, touched)}
                </div>
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <Envelope size={16} />
                  Email Address *
                </label>
                <input
                  type="email"
                  className={`form-control ${getFieldValidationClass('email', errors, touched)}`}
                  name="email"
                  placeholder="Enter email address"
                  value={form.email || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  required
                />
                <div className="invalid-feedback">
                  {getErrorMessage('email', errors, touched)}
                </div>
              </div>

              {/* Mobile */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <Telephone size={16} />
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  className={`form-control ${getFieldValidationClass('mobile', errors, touched)}`}
                  name="mobile"
                  placeholder="Enter 10-digit mobile number"
                  value={form.mobile || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  maxLength="10"
                  required
                />
                <div className="invalid-feedback">
                  {getErrorMessage('mobile', errors, touched)}
                </div>
              </div>

              {/* Gender */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <People size={16} />
                  Gender *
                </label>
                <select
                  className={`form-select ${getFieldValidationClass('gender', errors, touched)}`}
                  name="gender"
                  value={form.gender || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <div className="invalid-feedback">
                  {getErrorMessage('gender', errors, touched)}
                </div>
              </div>

              {/* Status */}
              <div className="col-md-6">
                <label className="form-label d-flex align-items-center gap-2">
                  <ToggleOn size={16} />
                  Status
                </label>
                <select
                  className="form-select"
                  name="status"
                  value={form.status || 'Active'}
                  onChange={handleInputChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Location */}
              <div className="col-12">
                <label className="form-label d-flex align-items-center gap-2">
                  <GeoAlt size={16} />
                  Location
                </label>
                <input
                  type="text"
                  className={`form-control ${getFieldValidationClass('location', errors, touched)}`}
                  name="location"
                  placeholder="Enter location (optional)"
                  value={form.location || ''}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                />
                <div className="invalid-feedback">
                  {getErrorMessage('location', errors, touched)}
                </div>
              </div>

              {/* Profile Picture */}
              <div className="col-12">
                <label className="form-label d-flex align-items-center gap-2">
                  <Upload size={16} />
                  Profile Picture
                </label>
                <div className="border rounded-3 p-4 text-center bg-light" style={{borderStyle: 'dashed', borderColor: '#dee2e6'}}>
                  <input
                    type="file"
                    className={`form-control ${errors.profile ? 'is-invalid' : ''}`}
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{display: 'none'}}
                    id="profile-upload"
                  />
                  <label htmlFor="profile-upload" className="cursor-pointer d-block">
                    {profile ? (
                      <div className="text-center">
                        <img
                          src={URL.createObjectURL(profile)}
                          alt="Profile preview"
                          className="profile-img profile-img-md mb-3"
                          style={{width: '80px', height: '80px'}}
                        />
                        <div className="text-muted small">
                          {profile.name} ({(profile.size / 1024).toFixed(1)} KB)
                        </div>
                        <div className="d-flex gap-2 justify-content-center mt-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setProfile(null);
                              setErrors(prev => ({ ...prev, profile: '' }));
                            }}
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              document.getElementById('profile-upload').click();
                            }}
                          >
                            Change Photo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="mb-3">
                          <Upload size={48} className="text-muted" />
                        </div>
                        <div className="text-muted">
                          <p className="mb-2">Click to upload or drag and drop</p>
                          <small>PNG, JPG, GIF up to 5MB</small>
                        </div>
                        <button 
                          type="button" 
                          className="btn btn-primary mt-2"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            document.getElementById('profile-upload').click();
                          }}
                        >
                          Choose File
                        </button>
                      </div>
                    )}
                  </label>
                </div>
                <div className="invalid-feedback d-block">
                  {errors.profile || ''}
                </div>
              </div>

              {/* Submit Button */}
              <div className="col-12">
                <div className="d-flex gap-3 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => navigate("/")}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary px-4 d-flex align-items-center gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading-spinner"></span>
                        Adding User...
                      </>
                    ) : (
                      <>
                        <Person size={18} />
                        Add User
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
