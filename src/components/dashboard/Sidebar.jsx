import React, { useState } from 'react';

const Sidebar = ({ role, activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = {
    admin: ['Overview', 'Manage Teachers', 'Manage Children', 'Notices', 'Complaints'],
    teacher: ['Overview', 'View Users', 'Manage Students', 'Notices', 'Attendance', 'Settings'],
    child: ['Overview', 'Notices', 'Complaints', 'Profile'],
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-purple-300 text-white px-4 py-2 rounded-lg shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Close Menu' : 'Open Menu'}
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-pink-50 border-r border-gray-200 shadow-lg
          transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300
          md:translate-x-0 md:flex md:flex-col md:p-6
        `}
      >
        {/* Title */}
        <h2 className="text-2xl font-bold text-purple-700 mb-8 text-center">
          {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
        </h2>

        {/* Links */}
        <ul className="space-y-3">
          {links[role]?.map((link) => (
            <li key={link}>
              <button
                onClick={() => { setActiveSection(link); setIsOpen(false); }}
                className={`
                  w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-300
                  ${activeSection === link ? 'bg-purple-400 text-white shadow-lg scale-105' : 'bg-white text-gray-700 hover:bg-purple-200 hover:shadow'}
                `}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
