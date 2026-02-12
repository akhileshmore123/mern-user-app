import { Link, useLocation } from "react-router-dom";
import { House, PersonPlus, People } from "react-bootstrap-icons";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-lg sticky-top" style={{
      background: 'rgb(0, 0, 0)',
      backdropFilter: 'blur(15px)',
      borderBottom: '2px solid #e74c3c',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
    }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/" style={{color: '#ecf0f1'}}>
          <div style={{
            background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
            borderRadius: '12px',
            padding: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(231, 76, 60, 0.3)'
          }}>
            <People size={24} style={{color: '#ffffff'}} />
          </div>
          <span style={{
            background: 'linear-gradient(135deg, #ecf0f1 0%, #bdc3c7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '1.4rem',
            fontWeight: '700'
          }}>UserHub</span>
        </Link>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
          style={{border: 'none', padding: '8px'}}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link 
                className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-3 ${
                  isActive('/') ? 'active' : ''
                }`}
                style={{
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  margin: '0 4px',
                  backgroundColor: isActive('/') ? 'rgba(231, 76, 60, 0.2)' : 'transparent',
                  color: isActive('/') ? '#e74c3c' : '#ecf0f1',
                  borderRadius: '8px',
                  border: isActive('/') ? '1px solid #e74c3c' : '1px solid transparent'
                }}
                to="/"
              >
                <House size={20} />
                <span>Users</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-3 ${
                  isActive('/add') ? 'active' : ''
                }`}
                style={{
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  margin: '0 4px',
                  backgroundColor: isActive('/add') ? 'rgba(231, 76, 60, 0.2)' : 'transparent',
                  color: isActive('/add') ? '#e74c3c' : '#ecf0f1',
                  borderRadius: '8px',
                  border: isActive('/add') ? '1px solid #e74c3c' : '1px solid transparent'
                }}
                to="/add"
              >
                <PersonPlus size={20} />
                <span>Add User</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}