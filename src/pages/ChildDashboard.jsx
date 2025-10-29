import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Sidebar from '../components/dashboard/Sidebar';
import { useNavigate } from 'react-router-dom';

const ChildDashboard = () => {
  const [activeSection, setActiveSection] = useState('Overview');
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeSection) {
      case 'Overview':
        return (
          <div className="p-6 space-y-6">
            <h1 className="text-3xl font-bold mb-6">Welcome to Your Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <h3 className="text-xl font-semibold mb-2">My Attendance</h3>
                <p className="text-2xl font-bold text-blue-600">95%</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow text-center">
                <h3 className="text-xl font-semibold mb-2">Assignments Completed</h3>
                <p className="text-2xl font-bold text-green-600">12/15</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow text-center">
                <h3 className="text-xl font-semibold mb-2">New Notices</h3>
                <p className="text-2xl font-bold text-purple-600">3</p>
              </div>

            </div>
          </div>
        );

      case 'Complaints':
        navigate('/complaintreg');
        return null;

      case 'Assignments':
        return (
          <div className="p-6 text-center">
            <h1 className="text-3xl font-bold mb-6">Assignments</h1>
            <p>Placeholder for assignments interface.</p>
          </div>
        );

      case 'Profile':
          navigate('/child-profile');
        return null
      

      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <Sidebar role="child" activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 ml-64 p-6 bg-white rounded-l-2xl shadow-inner">
          {renderContent()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default ChildDashboard;
