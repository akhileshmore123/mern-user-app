import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import { ArrowLeft, Person, Envelope, Telephone, GeoAlt, People, ToggleOn, Calendar, PencilSquare, TrashFill } from "react-bootstrap-icons";

export default function ViewUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get(`/users/search?keyword=${id}`);
        const userData = res.data[0];
        if (userData) {
          setUser(userData);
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

  const deleteUser = async () => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    
    try {
      await API.delete(`/users/${user._id}`);
      toast.success("User deleted successfully");
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      toast.error("Failed to delete user");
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

  if (!user) return null;

  return (
    <div className="container py-4 fade-in">
      <ToastContainer position="top-right" autoClose={3500} theme="colored" />
      
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center">
          <button 
            className="btn btn-outline-secondary me-3 rounded-circle p-2"
            onClick={() => navigate("/")}
            title="Back to Users"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="mb-0 fw-bold text-gradient">User Profile</h2>
            <p className="text-muted mb-0">View user details and information</p>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-warning d-flex align-items-center gap-2 px-3"
            onClick={() => navigate(`/edit/${user._id}`)}
            title="Edit User"
          >
            <PencilSquare size={16} />
            Edit
          </button>
          <button
            className="btn btn-outline-danger d-flex align-items-center gap-2 px-3"
            onClick={deleteUser}
            title="Delete User"
          >
            <TrashFill size={16} />
            Delete
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="row g-4">
        {/* Profile Card */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-soft h-100">
            <div className="card-body text-center p-4">
              {/* Profile Image */}
              <div className="mb-4">
                {user.profile ? (
                  <img
                    src={`${import.meta.env.VITE_API_URL.replace('/api','')}/uploads/${user.profile}`}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="profile-img profile-img-lg mb-3"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" fill="%23e9ecef"/><circle cx="90" cy="67" r="30" fill="%236c757d"/><ellipse cx="90" cy="135" rx="52" ry="37" fill="%236c757d"/></svg>`;
                    }}
                  />
                ) : (
                  <div className="profile-img profile-img-lg mb-3 d-flex align-items-center justify-content-center bg-light">
                    <Person size={48} className="text-muted" />
                  </div>
                )}
              </div>

              {/* Name and Status */}
              <h3 className="mb-2 fw-bold">{user.firstName} {user.lastName}</h3>
              <div className="mb-3">
                <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                  {user.status || 'Inactive'}
                </span>
              </div>

              {/* Quick Actions */}
              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-primary btn-sm flex-grow-1"
                  onClick={() => navigate(`/edit/${user._id}`)}
                >
                  <PencilSquare size={14} className="me-1" />
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Details Card */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-soft h-100">
            <div className="card-body p-4">
              <h4 className="mb-4 fw-bold">Contact Information</h4>
              
              <div className="row g-4">
                {/* Email */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <Envelope size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Email Address</h6>
                      <p className="mb-0 fw-medium">{user.email}</p>
                    </div>
                  </div>
                </div>

                {/* Mobile */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <Telephone size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Mobile Number</h6>
                      <p className="mb-0 fw-medium">{user.mobile || "Not provided"}</p>
                    </div>
                  </div>
                </div>

                {/* Gender */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <People size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Gender</h6>
                      <p className="mb-0 fw-medium">{user.gender || "Not specified"}</p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <GeoAlt size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Location</h6>
                      <p className="mb-0 fw-medium">{user.location || "Not provided"}</p>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <ToggleOn size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">Account Status</h6>
                      <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                        {user.status || 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* User ID */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3">
                    <div className="text-primary">
                      <Person size={20} />
                    </div>
                    <div>
                      <h6 className="text-muted mb-1">User ID</h6>
                      <p className="mb-0 fw-medium font-monospace">{user._id}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <hr className="my-4" />
              
              <div className="row">
                <div className="col-12">
                  <h5 className="mb-3 fw-bold">Additional Information</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <small className="text-muted d-block">Full Name</small>
                      <p className="mb-0 fw-medium">{user.firstName} {user.lastName}</p>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted d-block">Profile Created</small>
                      <p className="mb-0 fw-medium">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
