import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // ✅ Correct import
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Sidebar from '../components/dashboard/Sidebar';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('Overview');
  const navigate = useNavigate();  // ✅ Now it works

  const renderContent = () => {
    switch (activeSection) {
      case 'Overview':
        return (
          <div className="container py-4">
            <h1 className="mb-4 fw-bold">Admin Dashboard Overview</h1>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Total Teachers</h5>
                    <p className="display-6 text-primary">25</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Total Children</h5>
                    <p className="display-6 text-success">150</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Active Notices</h5>
                    <p className="display-6 text-warning">8</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Manage Teachers':
       navigate('/admin/teachers'); // ✅ Navigate to view teachers page
        return null;

      case 'Manage Children':
        navigate('/admin/children'); // ✅ Navigate to view children page
        return null;

      case 'Notices':
        return (
          <div className="container py-4">
            <h1 className="fw-bold mb-4">Notices</h1>
            <p>Notices panel coming soon...</p>
          </div>
        );

      case 'Complaints':
        navigate('/view-complaints');
        return null;

      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />
      <div className="d-flex grow pt-5">
        <Sidebar role="admin" activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="grow p-4 bg-white">
          {renderContent()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
