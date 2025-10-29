import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Sidebar from '../components/dashboard/Sidebar';

const TeacherDashboard = () => {
  const [activeSection, setActiveSection] = useState('Overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'Overview':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Teacher Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">My Students</h3>
                <p className="text-2xl font-bold text-blue-600">30</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Attendance Today</h3>
                <p className="text-2xl font-bold text-green-600">28/30</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Pending Notices</h3>
                <p className="text-2xl font-bold text-purple-600">2</p>
              </div>
            </div>
          </div>
        );
      case 'Manage Students':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Manage Students</h1>
            <p>Placeholder for student management interface.</p>
          </div>
        );
      case 'Notices':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Notices</h1>
            <p>Placeholder for notices interface.</p>
          </div>
        );
      case 'Attendance':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Attendance</h1>
            <p>Placeholder for attendance management.</p>
          </div>
        );
      case 'Settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Settings</h1>
            <p>Placeholder for teacher settings.</p>
          </div>
        );
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <Sidebar role="teacher" activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 ml-64 p-6 bg-white">
          {renderContent()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default TeacherDashboard;
