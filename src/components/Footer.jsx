import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaFacebook, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Expert<span className="text-orange-400">Connect</span>
            </h3>
            <p className="text-sm leading-relaxed">
              The world's leading platform to hire freelance scientists and industry experts for research and innovation.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-orange-400 transition" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="hover:text-orange-400 transition" aria-label="Twitter">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="hover:text-orange-400 transition" aria-label="Facebook">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="hover:text-orange-400 transition" aria-label="Email">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

          {/* For Clients */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Clients</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/post-project" className="hover:text-orange-400 transition">Post a Project</Link></li>
              <li><Link to="/browse" className="hover:text-orange-400 transition">Browse Experts</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">How It Works</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Pricing</Link></li>
            </ul>
          </div>

          {/* For Experts */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Experts</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-orange-400 transition">Become an Expert</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Expert Guidelines</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Resources</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Community</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-orange-400 transition">Help Center</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-orange-400 transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ExpertConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
