import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import { validateUserForm, getFieldValidationClass, getErrorMessage } from "../utils/validation";
import { ArrowLeft, Person, Envelope, Telephone, GeoAlt, People, ToggleOn, Upload } from "react-bootstrap-icons";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [existingProfile, setExistingProfile] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get(`/users/search?keyword=${id}`);
        const userData = res.data[0];
        if (userData) {
          setForm(userData);
          setExistingProfile(userData.profile);
        } else {
          toast.error("User not found");
          navigate("/");
        }
      } catch (error) {
        toast.error("Failed to load user data");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, navigate]);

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
    setProfile(file);
    
    // Validate file
    if (file) {
      const validation = validateUserForm(form, file);
      setErrors(prev => ({ ...prev, profile: validation.errors.profile || '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);
    
    // Validate entire form (profile is optional in edit)
    const validation = validateUserForm(form, profile);
    if (!validation.isValid && Object.keys(validation.errors).filter(key => key !== 'profile').length > 0) {
      setErrors(validation.errors);
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      Object.keys(form).forEach(k => data.append(k, form[k]));
      if (profile) data.append("profile", profile);

      await API.put(`/users/${id}`, data);
      toast.success("User updated successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update user");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-4">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading user data...</p>
        </div>
      </div>
    );
  }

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
          <h2 className="mb-0 fw-bold text-gradient">Edit User</h2>
          <p className="text-muted mb-0">Update user profile information</p>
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
                <div className="d-flex align-items-center gap-3">
                  <input
                    type="file"
                    className={`form-control ${errors.profile ? 'is-invalid' : ''}`}
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  {profile && (
                    <div className="text-muted small">
                      {profile.name} ({(profile.size / 1024).toFixed(1)} KB)
                    </div>
                  )}
                </div>
                <div className="invalid-feedback">
                  {errors.profile || ''}
                </div>
                
                {/* Profile Preview */}
                <div className="mt-3 d-flex align-items-center gap-3">
                  {profile ? (
                    <div>
                      <p className="text-muted small mb-2">New profile preview:</p>
                      <img
                        src={URL.createObjectURL(profile)}
                        alt="New profile preview"
                        className="profile-img profile-img-sm"
                      />
                    </div>
                  ) : existingProfile ? (
                    <div>
                      <p className="text-muted small mb-2">Current profile:</p>
                      <img
                        src={`http://localhost:4000/uploads/${existingProfile}`}
                        alt="Current profile"
                        className="profile-img profile-img-sm"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="text-muted">
                      <small>No profile picture</small>
                    </div>
                  )}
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
                    className="btn btn-warning px-4 d-flex align-items-center gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading-spinner"></span>
                        Updating User...
                      </>
                    ) : (
                      <>
                        <Person size={18} />
                        Update User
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
