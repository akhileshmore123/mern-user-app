import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Search, PlusLg, EyeFill, PencilSquare, TrashFill, Person, Envelope, Telephone, GeoAlt, People, Download } from "react-bootstrap-icons";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/users?page=${page}`);
      setUsers(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) return fetchUsers();

    setLoading(true);
    try {
      const res = await API.get(`/users/search?keyword=${encodeURIComponent(search.trim())}`);
      setUsers(res.data || []);
      setPage(1);
      setTotalPages(1);
    } catch {
      toast.error("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await API.delete(`/users/${id}`);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch {
      toast.error("Failed to delete user");
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(users.map(user => user._id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const deleteSelectedUsers = async () => {
    if (selectedUsers.length === 0) {
      toast.error("No users selected");
      return;
    }
    
    if (!window.confirm(`Are you sure you want to delete ${selectedUsers.length} user(s)?`)) return;
    
    try {
      await Promise.all(selectedUsers.map(id => API.delete(`/users/${id}`)));
      toast.success(`${selectedUsers.length} user(s) deleted successfully`);
      setSelectedUsers([]);
      fetchUsers();
    } catch {
      toast.error("Failed to delete selected users");
    }
  };

  const exportToCSV = async () => {
    try {
      const response = await API.get('/users/export', {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `users_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      toast.success("CSV exported successfully!");
    } catch (error) {
      toast.error("Failed to export CSV");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  return (
    <div className="container py-4">
      <ToastContainer position="top-right" autoClose={3500} theme="colored" />

      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="mb-0 fw-bold text-dark">User Management</h2>
          <p className="text-muted mb-0">Manage and organize your users</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/add" className="btn btn-primary d-flex align-items-center gap-2 shadow-sm px-4">
            <PlusLg size={18} />
            Add New User
          </Link>
          <button
            className="btn btn-success d-flex align-items-center gap-2 shadow-sm px-4"
            onClick={exportToCSV}
            disabled={loading}
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Search and Actions Bar */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex flex-column flex-lg-row gap-3">
            <div className="input-group flex-grow-1">
              <span className="input-group-text bg-white border-end-0 ps-3">
                <Search className="text-muted" size={18} />
              </span>
              <input
                type="text"
                className="form-control border-start-0 py-2"
                placeholder="Search by name, email, or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-primary px-4 d-flex align-items-center gap-2"
                onClick={handleSearch}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" />
                    <span>Searching...</span>
                  </>
                ) : (
                  "Search"
                )}
              </button>

              {search.trim() && (
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={() => {
                    setSearch("");
                    fetchUsers();
                  }}
                >
                  Clear
                </button>
              )}

              {selectedUsers.length > 0 && (
                <button
                  className="btn btn-danger px-4 d-flex align-items-center gap-2"
                  onClick={deleteSelectedUsers}
                >
                  <TrashFill size={16} />
                  Delete Selected ({selectedUsers.length})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="card border-0 shadow-sm">
        {loading ? (
          <div className="text-center py-5 my-5">
            <div className="spinner-border text-primary" style={{ width: "3.5rem", height: "3.5rem" }} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted fs-5">Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-5 my-5">
            <div className="mb-4">
              <People size={64} className="text-muted" />
            </div>
            <h4 className="text-secondary mb-3">No users found</h4>
            <p className="text-muted mb-4">
              {search.trim() ? "Try adjusting your search criteria" : "Get started by adding your first user"}
            </p>
            {!search.trim() && (
              <Link to="/add" className="btn btn-primary px-4">
                <PlusLg size={16} className="me-2" />
                Add Your First User
              </Link>
            )}
          </div>
        ) : (
          <>
            {/* Table */}
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4 py-3" style={{ width: "50px" }}>
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={selectedUsers.length === users.length && users.length > 0}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th className="ps-4 py-3">User</th>
                    <th className="py-3">Contact</th>
                    <th className="py-3">Location</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className={selectedUsers.includes(user._id) ? 'table-active' : ''}>
                      <td className="ps-4">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedUsers.includes(user._id)}
                          onChange={() => handleSelectUser(user._id)}
                        />
                      </td>
                      <td className="ps-4">
                        <div className="d-flex align-items-center gap-3">
                          <div className="position-relative">
                            {user.profile ? (
                              <img
                                src={`${import.meta.env.VITE_API_URL.replace('/api','')}/uploads/${user.profile}`}
                                alt={`${user.firstName} ${user.lastName}`}
                                className="profile-img profile-img-sm"
                                onLoad={() => console.log('Image loaded successfully:', user.profile)}
                                onError={(e) => {
                                  console.error('Image failed to load:', user.profile);
                                  console.error('Image URL:', `${import.meta.env.VITE_API_URL.replace('/api','')}/uploads/${user.profile}`);
                                  e.target.style.display = 'none';
                                  e.target.nextElementSibling.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div 
                              className="profile-img profile-img-sm bg-light d-flex align-items-center justify-content-center"
                              style={{ display: user.profile ? 'none' : 'flex' }}
                            >
                              <Person size={16} className="text-muted" />
                            </div>
                          </div>
                          <div>
                            <div className="fw-medium">{user.firstName} {user.lastName}</div>
                            <small className="text-muted">ID: {user._id.slice(-8)}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex flex-column gap-1">
                          <div className="d-flex align-items-center gap-2">
                            <Envelope size={14} className="text-muted" />
                            <small className="text-truncate" style={{ maxWidth: "200px" }}>
                              {user.email}
                            </small>
                          </div>
                          {user.mobile && (
                            <div className="d-flex align-items-center gap-2">
                              <Telephone size={14} className="text-muted" />
                              <small>{user.mobile}</small>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        {user.location ? (
                          <div className="d-flex align-items-center gap-2">
                            <GeoAlt size={14} className="text-muted" />
                            <span>{user.location}</span>
                          </div>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td>
                        <span
                          className={`badge px-3 py-2 fs-6 ${
                            user.status === "Active"
                              ? "bg-success-subtle text-success"
                              : "bg-secondary-subtle text-secondary"
                          }`}
                        >
                          {user.status || "Inactive"}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <div className="btn-group" role="group">
                          <Link
                            to={`/view/${user._id}`}
                            className="btn btn-sm btn-outline-primary"
                            title="View User"
                          >
                            <EyeFill size={16} />
                          </Link>
                          <Link
                            to={`/edit/${user._id}`}
                            className="btn btn-sm btn-outline-warning"
                            title="Edit User"
                          >
                            <PencilSquare size={16} />
                          </Link>
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="btn btn-sm btn-outline-danger"
                            title="Delete User"
                          >
                            <TrashFill size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="card-footer bg-white border-0 d-flex justify-content-between align-items-center px-4 py-3">
                <small className="text-muted">
                  Showing <strong>{users.length}</strong> users • Page <strong>{page}</strong> of <strong>{totalPages}</strong>
                </small>
                <div className="btn-group">
                  <button
                    className="btn btn-outline-secondary btn-sm px-3"
                    disabled={page === 1 || loading}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm px-3"
                    disabled={page === totalPages || loading}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}