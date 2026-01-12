import React from 'react';
import { Link } from 'react-router-dom';
import { FaFlask, FaChartLine, FaDna, FaMicroscope, FaRobot, FaLeaf, FaIndustry, FaBrain } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';
import Footer from '../components/Footer';

const Home = () => {
  const categories = [
    { icon: FaFlask, name: 'Chemistry', count: '450+' },
    { icon: FaChartLine, name: 'Data Science', count: '620+' },
    { icon: FaDna, name: 'Biology', count: '380+' },
    { icon: FaMicroscope, name: 'Research', count: '510+' },
    { icon: FaRobot, name: 'AI/ML', count: '290+' },
    { icon: FaLeaf, name: 'Environmental', count: '220+' },
    { icon: FaIndustry, name: 'Engineering', count: '340+' },
    { icon: FaBrain, name: 'Neuroscience', count: '180+' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'R&D Director, TechCorp',
      image: 'https://i.pravatar.cc/150?img=47',
      text: 'ExpertConnect helped us find a brilliant data scientist for our AI project. The quality of experts here is unmatched.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Startup Founder',
      image: 'https://i.pravatar.cc/150?img=12',
      text: 'Found the perfect chemistry expert within 24 hours. The platform made it so easy to connect and collaborate.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Research Lead',
      image: 'https://i.pravatar.cc/150?img=45',
      text: 'Working with PhD-level experts through ExpertConnect transformed our research capabilities. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="w-full font-sans">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20 md:py-28 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center animate-fade-in">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white max-w-5xl leading-tight mb-6">
            Hire Freelance Scientists &{' '}
            <span className="bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400 bg-clip-text text-transparent">
              Industry Experts
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            The world's leading platform to hire PhD-qualified scientists and experts for research, product development, and data analysis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/post-project"
              className="w-full sm:w-auto bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-500 dark:to-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-700 hover:to-orange-800 dark:hover:from-orange-600 dark:hover:to-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0"
            >
              Post a Project
            </Link>
            <Link 
              to="/browse"
              className="w-full sm:w-auto bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-xl text-lg font-semibold hover:border-orange-600 dark:hover:border-orange-400 hover:text-orange-600 dark:hover:text-orange-400 transition-all shadow-md hover:shadow-lg"
            >
              Find Experts
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-20 md:py-24 bg-white dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              How ExpertConnect Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Simple steps to connect with the world's best scientific minds
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900 dark:to-orange-800 text-orange-700 dark:text-orange-300 w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Post a Project</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Tell us what you need. It's free to post and you'll receive quotes within 24 hours.
              </p>
            </div>
            {/* Step 2 */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-200 to-orange-300 dark:from-orange-800 dark:to-orange-700 text-orange-800 dark:text-orange-200 w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Get Bids</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Review profiles, chat with experts, and choose the best fit for your specific requirements.
              </p>
            </div>
            {/* Step 3 */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 text-green-700 dark:text-green-300 w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Hire Expert</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Work securely through our platform and only pay when the project is completed to your satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Browse by Expertise
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find experts across various scientific and research domains
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={index}
                  to="/browse"
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all transform hover:-translate-y-2 flex flex-col items-center text-center group"
                >
                  <div className="bg-orange-50 dark:bg-orange-900/30 p-4 rounded-xl mb-4 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50 transition-colors">
                    <Icon className="text-orange-600 dark:text-orange-400 text-3xl group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-base">{category.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{category.count} Experts</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 md:py-24 bg-white dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              See what our clients say about working with ExpertConnect
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800/50 p-6 md:p-8 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all transform hover:-translate-y-2"
              >
                <div className="flex items-center mb-5">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full mr-4 object-cover ring-2 ring-orange-100 dark:ring-orange-900"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;