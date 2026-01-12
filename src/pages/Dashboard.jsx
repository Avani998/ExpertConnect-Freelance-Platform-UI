import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFolderOpen,
  FaEnvelope,
  FaBell,
  FaCheckCircle,
  FaClock,
  FaTimes,
  FaProjectDiagram,
  FaUsers,
  FaDollarSign,
} from 'react-icons/fa';
import Footer from '../components/Footer';

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState('projects');

  // Mock data
  const stats = {
    ongoingProjects: 3,
    messages: 12,
    totalSpent: 8500,
    activeExperts: 2,
  };

  const projects = [
    {
      id: 1,
      title: 'AI Model Development for E-commerce',
      expert: 'Dr. Sarah Mitchell',
      status: 'in-progress',
      budget: 5000,
      deadline: '2024-02-15',
      progress: 65,
    },
    {
      id: 2,
      title: 'Data Analysis for Market Research',
      expert: 'Dr. Maria Garcia',
      status: 'in-progress',
      budget: 3000,
      deadline: '2024-02-10',
      progress: 80,
    },
    {
      id: 3,
      title: 'Chemistry Research Consultation',
      expert: 'Dr. James Anderson',
      status: 'completed',
      budget: 2000,
      deadline: '2024-01-20',
      progress: 100,
    },
  ];

  const messages = [
    {
      id: 1,
      from: 'Dr. Sarah Mitchell',
      subject: 'Project Update - AI Model Development',
      preview: 'I have completed the initial data preprocessing phase...',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: 2,
      from: 'Dr. Maria Garcia',
      subject: 'Question about data requirements',
      preview: 'Could you please provide additional information about...',
      time: '5 hours ago',
      unread: true,
    },
    {
      id: 3,
      from: 'Support Team',
      subject: 'Welcome to ExpertConnect!',
      preview: 'Thank you for joining our platform...',
      time: '1 day ago',
      unread: false,
    },
  ];

  const notifications = [
    {
      id: 1,
      type: 'project',
      message: 'New bid received on your project',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 2,
      type: 'message',
      message: 'Dr. Sarah Mitchell sent you a message',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 3,
      type: 'project',
      message: 'Project "Data Analysis" is 80% complete',
      time: '1 day ago',
      read: true,
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FaCheckCircle className="text-green-500" />;
      case 'in-progress':
        return <FaClock className="text-orange-500" />;
      default:
        return <FaTimes className="text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 p-6 transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">Ongoing Projects</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent">{stats.ongoingProjects}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900 dark:to-orange-800 p-4 rounded-xl">
                <FaProjectDiagram className="text-orange-600 dark:text-orange-400 text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 p-6 transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">Unread Messages</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-green-700 dark:from-green-400 dark:to-green-500 bg-clip-text text-transparent">{stats.messages}</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 p-4 rounded-xl">
                <FaEnvelope className="text-green-600 dark:text-green-400 text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 p-6 transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">Total Spent</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-400 dark:to-purple-500 bg-clip-text text-transparent">${stats.totalSpent.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 p-4 rounded-xl">
                <FaDollarSign className="text-purple-600 dark:text-purple-400 text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 p-6 transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">Active Experts</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent">{stats.activeExperts}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900 dark:to-orange-800 p-4 rounded-xl">
                <FaUsers className="text-orange-600 dark:text-orange-400 text-2xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Menu */}
          <aside className="lg:w-64 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 p-6 h-fit sticky top-20">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveMenu('projects')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  activeMenu === 'projects'
                    ? 'bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FaFolderOpen />
                <span>My Projects</span>
              </button>
              <button
                onClick={() => setActiveMenu('messages')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  activeMenu === 'messages'
                    ? 'bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FaEnvelope />
                <span>Messages</span>
                {stats.messages > 0 && (
                  <span className="ml-auto bg-orange-600 dark:bg-orange-500 text-white text-xs px-2.5 py-1 rounded-full font-semibold">
                    {stats.messages}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveMenu('notifications')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  activeMenu === 'notifications'
                    ? 'bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FaBell />
                <span>Notifications</span>
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="ml-auto bg-orange-600 dark:bg-orange-500 text-white text-xs px-2.5 py-1 rounded-full font-semibold">
                    {notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeMenu === 'projects' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">My Projects</h2>
                  <Link
                    to="/post-project"
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition"
                  >
                    Post New Project
                  </Link>
                </div>

                <div className="space-y-4">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-800 mb-2">{project.title}</h3>
                          <p className="text-sm text-gray-600">Expert: {project.expert}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(project.status)}
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              project.status
                            )}`}
                          >
                            {project.status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-orange-600 h-2 rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-sm">
                        <div>
                          <span className="text-gray-600">Budget: </span>
                          <span className="font-semibold text-gray-800">${project.budget.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Deadline: </span>
                          <span className="font-semibold text-gray-800">{project.deadline}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMenu === 'messages' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Messages</h2>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition ${
                        message.unread ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800">{message.from}</h3>
                        <span className="text-xs text-gray-500">{message.time}</span>
                      </div>
                      <p className="font-medium text-gray-700 mb-1">{message.subject}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{message.preview}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMenu === 'notifications' && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Notifications</h2>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`border rounded-lg p-4 ${
                        !notification.read ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <p className="text-gray-700">{notification.message}</p>
                        <span className="text-xs text-gray-500 ml-4">{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
