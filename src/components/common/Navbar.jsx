import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/Authslice';


const Navbar = () => {
  const { isAuthenticated, role } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          KIDS GARDEN
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {isAuthenticated && (
              <>
                {role === 'admin' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/teachers">Teachers</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/children">Children</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/notices">Notices</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/notices">Complaints</Link>
                    </li>
                  </>
                )}
                {role === 'teacher' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/teacher/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/teacher/attendance">Attendance</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/teacher/reports">Reports</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/notices">Complaints</Link>
                    </li>
                  </>
                )}
                {role === 'child' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/parent/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/parent/fees">Fees</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/parent/notices">Notices</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/complaintreg">Add Complaints</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/review-form">Review</Link>
                    </li>
                  </>
                )}
              </>
            )}
          </ul>
          <ul className="navbar-nav">
            {isAuthenticated ? (
              <li className="nav-item">
                <button className="btn btn-outline-light" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;