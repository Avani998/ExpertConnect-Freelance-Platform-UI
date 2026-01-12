import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaDollarSign, FaEnvelope, FaLinkedin, FaTwitter, FaUniversity } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
import Footer from '../components/Footer';

const ExpertProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock expert data - in a real app, this would come from an API
  const expertData = {
    1: {
      name: 'Dr. Sarah Mitchell',
      title: 'Senior Data Scientist | AI Research',
      tagline: 'Transforming businesses through AI and machine learning innovation',
      rating: 4.9,
      reviews: 127,
      location: 'San Francisco, USA',
      hourlyRate: 150,
      image: 'https://i.pravatar.cc/300?img=47',
      education: 'PhD in Computer Science, Stanford University',
      experience: '10+ years',
      verified: true,
      skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Analysis', 'Deep Learning', 'NLP', 'Computer Vision', 'Statistics'],
      overview: 'Dr. Sarah Mitchell is a leading expert in artificial intelligence and machine learning with over 10 years of experience in research and industry applications. She has published 50+ papers in top-tier conferences and journals, and has worked with Fortune 500 companies to implement AI solutions that drive business value.',
      portfolio: [
        { title: 'E-commerce Recommendation System', description: 'Built a deep learning model that increased sales by 35%', year: '2023' },
        { title: 'Healthcare AI Platform', description: 'Developed AI system for early disease detection', year: '2022' },
        { title: 'Natural Language Processing API', description: 'Created NLP service processing 1M+ requests daily', year: '2021' },
      ],
      reviews: [
        { name: 'John Smith', rating: 5, text: 'Exceptional work! Sarah delivered exactly what we needed and more.', date: '2024-01-15', project: 'ML Model Development' },
        { name: 'Lisa Brown', rating: 5, text: 'Professional, knowledgeable, and great communication throughout the project.', date: '2023-12-20', project: 'Data Analysis Project' },
        { name: 'Michael Davis', rating: 4, text: 'Very satisfied with the results. Would definitely work with Sarah again.', date: '2023-11-10', project: 'AI Consulting' },
      ],
    },
    2: {
      name: 'Dr. James Anderson',
      title: 'Biochemistry Expert | Pharmaceutical Research',
      tagline: 'Advancing drug discovery through innovative research',
      rating: 4.8,
      reviews: 89,
      location: 'Boston, USA',
      hourlyRate: 140,
      image: 'https://i.pravatar.cc/300?img=12',
      education: 'PhD in Biochemistry, MIT',
      experience: '12+ years',
      verified: true,
      skills: ['Biochemistry', 'Drug Development', 'Molecular Biology', 'Lab Research', 'Pharmaceutical Analysis', 'Protein Chemistry'],
      overview: 'Dr. James Anderson specializes in pharmaceutical research and drug development with extensive experience in both academic and industry settings.',
      portfolio: [],
      reviews: [],
    },
  };

  const expert = expertData[id] || expertData[1]; // Default to first expert if ID not found

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover ring-4 ring-white dark:ring-gray-800 shadow-xl"
                />
                {expert.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-orange-600 dark:bg-orange-500 rounded-full p-2 shadow-lg">
                    <FaCheckCircle className="text-white text-xl" title="Verified Expert" />
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">{expert.name}</h1>
                  </div>
                  <p className="text-xl text-gray-700 dark:text-gray-300 font-semibold mb-3">{expert.title}</p>
                  <p className="text-gray-600 dark:text-gray-400 italic mb-6 leading-relaxed">{expert.tagline}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <FaStar className="text-yellow-400" />
                      <span className="font-medium text-gray-800">{expert.rating}</span>
                      <span>({expert.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaMapMarkerAlt />
                      <span>{expert.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaDollarSign />
                      <span className="font-bold text-gray-800">${expert.hourlyRate}/hr</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 w-full md:w-auto">
                  <button className="bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 dark:hover:from-orange-600 dark:hover:to-orange-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 justify-center transform hover:-translate-y-0.5 active:translate-y-0">
                    <FaEnvelope />
                    Contact Expert
                  </button>
                  <div className="flex gap-3 justify-center">
                    <a href="#" className="p-2 text-gray-400 dark:text-gray-500 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 rounded-lg transition-all" aria-label="LinkedIn">
                      <FaLinkedin size={20} />
                    </a>
                    <a href="#" className="p-2 text-gray-400 dark:text-gray-500 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 rounded-lg transition-all" aria-label="Twitter">
                      <FaTwitter size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 mb-6 overflow-hidden">
          <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-700">
            {['overview', 'skills', 'portfolio', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-semibold transition-all relative ${
                  activeTab === tab
                    ? 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-400 dark:to-orange-500"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 p-6 md:p-10">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
                <p className="text-gray-600 leading-relaxed">{expert.overview}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <FaUniversity />
                    Education
                  </h3>
                  <p className="text-gray-600">{expert.education}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Experience</h3>
                  <p className="text-gray-600">{expert.experience} of professional experience</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Skills & Expertise</h2>
              <div className="flex flex-wrap gap-3">
                {expert.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-orange-50 text-orange-700 rounded-lg font-medium hover:bg-orange-100 transition cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Portfolio & Projects</h2>
              {expert.portfolio && expert.portfolio.length > 0 ? (
                <div className="space-y-4">
                  {expert.portfolio.map((project, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                        <span className="text-sm text-gray-500">{project.year}</span>
                      </div>
                      <p className="text-gray-600">{project.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Portfolio information coming soon.</p>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Client Reviews ({expert.reviews.length})
              </h2>
              {expert.reviews && expert.reviews.length > 0 ? (
                <div className="space-y-6">
                  {expert.reviews.map((review, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-800">{review.name}</h4>
                          <p className="text-sm text-gray-500">{review.project}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                      </div>
                      <p className="text-gray-600">{review.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No reviews yet.</p>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ExpertProfile;
