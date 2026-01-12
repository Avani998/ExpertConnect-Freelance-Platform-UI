import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaStar, FaFilter, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import { FaList, FaTh } from 'react-icons/fa';
import Footer from '../components/Footer';

const BrowseExperts = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minRating, setMinRating] = useState(0);

  // Mock expert data
  const experts = [
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      title: 'Senior Data Scientist | AI Research',
      rating: 4.9,
      reviews: 127,
      location: 'San Francisco, USA',
      hourlyRate: 150,
      skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Analysis'],
      image: 'https://i.pravatar.cc/150?img=47',
      bio: 'PhD in Computer Science with 10+ years in AI and machine learning research.',
    },
    {
      id: 2,
      name: 'Dr. James Anderson',
      title: 'Biochemistry Expert | Pharmaceutical Research',
      rating: 4.8,
      reviews: 89,
      location: 'Boston, USA',
      hourlyRate: 140,
      skills: ['Biochemistry', 'Drug Development', 'Molecular Biology', 'Lab Research'],
      image: 'https://i.pravatar.cc/150?img=12',
      bio: 'Expert in pharmaceutical research with extensive experience in drug discovery.',
    },
    {
      id: 3,
      name: 'Dr. Maria Garcia',
      title: 'Environmental Scientist | Climate Research',
      rating: 5.0,
      reviews: 156,
      location: 'Barcelona, Spain',
      hourlyRate: 120,
      skills: ['Climate Science', 'Environmental Policy', 'Data Analysis', 'Research'],
      image: 'https://i.pravatar.cc/150?img=45',
      bio: 'Leading researcher in climate science with published work in top journals.',
    },
    {
      id: 4,
      name: 'Dr. Robert Chen',
      title: 'Neuroscience Researcher | Brain Imaging',
      rating: 4.7,
      reviews: 73,
      location: 'Singapore',
      hourlyRate: 130,
      skills: ['Neuroscience', 'MRI Analysis', 'Cognitive Science', 'Statistics'],
      image: 'https://i.pravatar.cc/150?img=33',
      bio: 'PhD in Neuroscience specializing in brain imaging and cognitive research.',
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      title: 'Chemical Engineer | Process Optimization',
      rating: 4.9,
      reviews: 98,
      location: 'London, UK',
      hourlyRate: 145,
      skills: ['Chemical Engineering', 'Process Design', 'Simulation', 'Optimization'],
      image: 'https://i.pravatar.cc/150?img=20',
      bio: 'Expert in chemical process optimization with industry and academic experience.',
    },
    {
      id: 6,
      name: 'Dr. Ahmed Hassan',
      title: 'Quantum Physicist | Research Scientist',
      rating: 4.8,
      reviews: 64,
      location: 'Cairo, Egypt',
      hourlyRate: 160,
      skills: ['Quantum Physics', 'Quantum Computing', 'Theoretical Physics', 'Research'],
      image: 'https://i.pravatar.cc/150?img=51',
      bio: 'Renowned quantum physicist with expertise in quantum computing applications.',
    },
    {
      id: 7,
      name: 'Dr. Emma Wilson',
      title: 'Bioinformatics Expert | Genomics',
      rating: 4.9,
      reviews: 112,
      location: 'Cambridge, UK',
      hourlyRate: 135,
      skills: ['Bioinformatics', 'Genomics', 'R Programming', 'Data Science'],
      image: 'https://i.pravatar.cc/150?img=27',
      bio: 'Specialist in genomic data analysis and bioinformatics research.',
    },
    {
      id: 8,
      name: 'Dr. Carlos Rodriguez',
      title: 'Materials Scientist | Nanotechnology',
      rating: 4.6,
      reviews: 85,
      location: 'Mexico City, Mexico',
      hourlyRate: 125,
      skills: ['Materials Science', 'Nanotechnology', 'SEM/TEM', 'Materials Testing'],
      image: 'https://i.pravatar.cc/150?img=38',
      bio: 'Expert in nanomaterials and advanced materials characterization.',
    },
  ];

  const categories = ['all', 'Data Science', 'Biology', 'Chemistry', 'Physics', 'Engineering', 'Environmental'];

  const filteredExperts = experts.filter((expert) => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || expert.skills.some(skill => skill.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchesRating = expert.rating >= minRating;
    return matchesSearch && matchesCategory && matchesRating;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Browse Experts</h1>
            <p className="text-gray-600 dark:text-gray-400">Find the perfect expert for your project</p>
          </div>
          {/* Search and View Toggle */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search experts by name, skills, or expertise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-600'}`}
                aria-label="Grid view"
              >
                <FaTh />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-600'}`}
                aria-label="List view"
              >
                <FaList />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filter Sidebar */}
            <aside className="lg:w-64 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md h-fit sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <FaFilter />
                <h3 className="font-bold text-gray-800 dark:text-white">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Minimum Rating: {minRating > 0 ? minRating.toFixed(1) : 'Any'}
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={minRating}
                  onChange={(e) => setMinRating(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Any</span>
                  <span>5.0</span>
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setMinRating(0);
                }}
                className="w-full text-sm text-orange-600 hover:text-orange-800 font-medium"
              >
                Reset Filters
              </button>
            </aside>

            {/* Experts Grid/List */}
            <main className="flex-1">
              <div className="mb-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Showing <span className="font-bold text-gray-900 dark:text-white">{filteredExperts.length}</span> expert{filteredExperts.length !== 1 ? 's' : ''}
                </p>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredExperts.map((expert) => (
                    <div
                      key={expert.id}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-2xl border border-gray-100 dark:border-gray-700 transition-all transform hover:-translate-y-2 overflow-hidden group"
                    >
                      <div className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="relative">
                            <img
                              src={expert.image}
                              alt={expert.name}
                              className="w-16 h-16 rounded-full object-cover ring-2 ring-orange-100 dark:ring-orange-900 group-hover:ring-orange-400 dark:group-hover:ring-orange-500 transition-all"
                            />
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white truncate">{expert.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{expert.title}</p>
                            <div className="flex items-center gap-1 mt-2">
                              <FaStar className="text-yellow-400 text-sm" />
                              <span className="text-sm font-semibold text-gray-900 dark:text-white">{expert.rating}</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">({expert.reviews})</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">{expert.bio}</p>

                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                          <FaMapMarkerAlt className="text-gray-400 text-xs" />
                          <span className="truncate">{expert.location}</span>
                          <span className="mx-1 text-gray-300 dark:text-gray-600">•</span>
                          <FaDollarSign className="text-gray-400 text-xs" />
                          <span className="font-semibold text-gray-900 dark:text-white">${expert.hourlyRate}/hr</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-5">
                          {expert.skills.slice(0, 3).map((skill, index) => (
                            <span
                              key={index}
                              className="px-2.5 py-1 bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-medium rounded-lg"
                            >
                              {skill}
                            </span>
                          ))}
                          {expert.skills.length > 3 && (
                            <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-lg">
                              +{expert.skills.length - 3}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/expert/${expert.id}`}
                          className="block w-full text-center bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white py-2.5 rounded-lg font-semibold hover:from-orange-700 hover:to-orange-800 dark:hover:from-orange-600 dark:hover:to-orange-700 transition-all shadow-md hover:shadow-lg"
                        >
                          View Profile
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredExperts.map((expert) => (
                    <div
                      key={expert.id}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-2xl border border-gray-100 dark:border-gray-700 transition-all p-6 md:p-8 group"
                    >
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="relative flex-shrink-0">
                          <img
                            src={expert.image}
                            alt={expert.name}
                            className="w-24 h-24 rounded-full object-cover ring-2 ring-orange-100 dark:ring-orange-900 group-hover:ring-orange-400 dark:group-hover:ring-orange-500 transition-all"
                          />
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-1">{expert.name}</h3>
                              <p className="text-gray-600 dark:text-gray-400 mb-2">{expert.title}</p>
                              <div className="flex items-center gap-1">
                                <FaStar className="text-yellow-400" />
                                <span className="font-semibold text-gray-900 dark:text-white">{expert.rating}</span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">({expert.reviews} reviews)</span>
                              </div>
                            </div>
                            <div className="mt-3 md:mt-0 md:text-right">
                              <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent">
                                ${expert.hourlyRate}/hr
                              </p>
                            </div>
                          </div>

                          <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{expert.bio}</p>

                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                            <FaMapMarkerAlt className="text-gray-400" />
                            <span>{expert.location}</span>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-5">
                            {expert.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-3 py-1.5 bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-sm font-medium rounded-lg"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <Link
                            to={`/expert/${expert.id}`}
                            className="inline-block bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-orange-700 hover:to-orange-800 dark:hover:from-orange-600 dark:hover:to-orange-700 transition-all shadow-md hover:shadow-lg"
                          >
                            View Profile
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {filteredExperts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No experts found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setMinRating(0);
                    }}
                    className="mt-4 text-orange-600 hover:text-orange-800 font-medium"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BrowseExperts;
