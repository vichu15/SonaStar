import React, { useState, useEffect, useRef } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaChevronDown,
  FaTimes,
  FaBars,
  FaSearch,
  FaSun,
  FaMoon,
  FaArrowRight,
  FaHome,
  FaUsers,
  FaBolt,
  FaBoxOpen,
  FaFlask,
  FaRocket,
  FaPhoneAlt,
  FaBlog
} from "react-icons/fa";

const Navbar = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const navItems = [
    { name: "Home", key: "home", icon: FaHome },
    { name: "About Us", key: "about", icon: FaUsers },
    { 
      name: "Services", 
      key: "services", 
      hasDropdown: true, 
      icon: FaBolt,
      dropdownItems: [
        { name: "Outsourcing", desc: "Global talent solutions", icon: "🌍" },
        { name: "Linguistics", desc: "Translation & localization", icon: "🗣️" },
        { name: "Testing", desc: "Quality assurance", icon: "🔬" },
        { name: "Design Engineering", desc: "Creative solutions", icon: "🎨" },
        { name: "Unreal Engine", desc: "Game development", icon: "🎮" },
        { name: "Flexi Staffing Services", desc: "Flexible workforce", icon: "👔" },
        { name: "Innovative HR Solution", desc: "Human resources", icon: "🤝" },
        { name: "HR Services", desc: "HR management", icon: "👥" },
        { name: "Tech Services", desc: "Technology consulting", icon: "💻" },
        { name: "Management Consulting", desc: "Business strategy", icon: "📊" },
        { name: "Communication", desc: "Communication solutions", icon: "📞" },
        { name: "Engineering", desc: "Engineering services", icon: "⚙️" },
        { name: "Safety and Auditing", desc: "Safety compliance", icon: "🛡️" }
      ]
    },
    { name: "Products", key: "products", icon: FaBoxOpen },
    { name: "R & D", key: "rd", icon: FaFlask },
    { 
      name: "Career", 
      key: "career", 
      hasDropdown: true, 
      icon: FaRocket,
      dropdownItems: [
        { name: "Current Openings", desc: "Join our amazing team", icon: "💼" },
        { name: "Internships", desc: "Learning opportunities", icon: "🎓" },
        { name: "Campus Hiring", desc: "Fresh graduate programs", icon: "🏫" },
      ]
    },
    { name: "Contact Us", key: "contact", icon: FaPhoneAlt },
    { name: "Blog", key: "blog", icon: FaBlog },
  ];

  const socialLinks = [
    { Icon: FaFacebookF, color: "hover:text-blue-400", bg: "hover:bg-blue-500/20" },
    { Icon: FaTwitter, color: "hover:text-sky-400", bg: "hover:bg-sky-500/20" },
    { Icon: FaInstagram, color: "hover:text-pink-400", bg: "hover:bg-pink-500/20" },
    { Icon: FaLinkedinIn, color: "hover:text-blue-400", bg: "hover:bg-blue-500/20" },
    { Icon: FaYoutube, color: "hover:text-red-400", bg: "hover:bg-red-500/20" },
  ];

  return (
    <div className={`relative ${darkMode ? 'dark' : ''}`}>
      {/* Animated background gradient */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, #3b82f6 0%, transparent 50%)`
        }}
      />

      {/* Main Navigation with glassmorphism and increased width */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 w-full ${
          isScrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl border-b border-white/20"
            : "bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg"
        }`}
      >
        <div className="w-full max-w-none px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex justify-between items-center py-3 sm:py-4">
            {/* Enhanced Logo */}
            <div
              className="flex items-center space-x-2 sm:space-x-4 group cursor-pointer"
              onClick={() => onNavigate("home")}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl sm:rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-all duration-300" />
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center transform group-hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
                  <img
                    src="/Sona-star-logo-1.png"
                    alt="SONA STAR Logo"
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                  />
                </div>
              </div>

              <div className="hidden xs:block">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent font-poppins">
                  SONA STAR
                </h1>
                <p className="text-xs lg:text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide hidden sm:block">
                  Science • Technology • Automation • Robotics
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide sm:hidden">
                  STAR Solutions
                </p>
              </div>
            </div>

            {/* Desktop Navigation with enhanced effects */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item, index) => (
                <div 
                  key={index} 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.hasDropdown ? item.key : null)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => onNavigate(item.key)}
                    className={`relative flex items-center space-x-2 px-3 xl:px-4 py-2 xl:py-3 rounded-xl font-medium transition-all duration-300 group overflow-hidden text-sm xl:text-base ${
                      currentPage === item.key
                        ? "text-cyan-600 dark:text-cyan-400 bg-cyan-50/80 dark:bg-cyan-900/30"
                        : "text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400"
                    }`}
                  >
                    {/* Hover background effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl" />
                    
                    <item.icon className="relative z-10 text-sm xl:text-base" />
                    <span className="relative z-10">{item.name}</span>
                    {item.hasDropdown && (
                      <FaChevronDown
                        size={12}
                        className={`relative z-10 transition-transform duration-300 ${
                          activeDropdown === item.key ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Enhanced Dropdown Menu */}
                 {item.hasDropdown && activeDropdown === item.key && (
  <div className="absolute top-full left-0 mt-2 w-72 xl:w-80 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-400">
    <div className="p-2">
      {item.dropdownItems?.map((dropdownItem, idx) => (
        <a
          key={idx}
          href="#"
          className="flex items-center space-x-3 xl:space-x-4 p-3 xl:p-4 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 dark:hover:from-cyan-900/30 dark:hover:to-blue-900/30 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 group"
        >
          <div className="w-8 h-8 xl:w-10 xl:h-10 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 flex items-center justify-center text-sm xl:text-lg group-hover:scale-110 transition-transform duration-300">
            {dropdownItem.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm xl:text-base truncate">{dropdownItem.name}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-cyan-500/70 truncate">
              {dropdownItem.desc}
            </div>
          </div>
          <FaArrowRight size={14} className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0" />
        </a>
      ))}
    </div>
  </div>
)}

                </div>
              ))}
            </div>

            {/* Enhanced Action Buttons */}
            <div className="hidden lg:flex items-center space-x-2 xl:space-x-3">
              {/* Search Button */}
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                <FaSearch size={16} className="xl:text-lg text-gray-600 dark:text-gray-400" />
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                {darkMode ? (
                  <FaSun size={16} className="xl:text-lg text-yellow-500" />
                ) : (
                  <FaMoon size={16} className="xl:text-lg text-gray-600" />
                )}
              </button>

              {/* Enhanced CTA Button */}
              <button className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 xl:px-8 py-2 xl:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-sm xl:text-base">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Get Quote</span>
                  <FaArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <button
              className="lg:hidden relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 flex items-center justify-center transition-all duration-300 hover:scale-105"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative w-5 h-5 sm:w-6 sm:h-6">
                <FaBars 
                  size={18} 
                  className={`absolute inset-0 text-gray-700 dark:text-gray-300 transition-all duration-300 ${
                    isMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
                  }`} 
                />
                <FaTimes 
                  size={18} 
                  className={`absolute inset-0 text-gray-700 dark:text-gray-300 transition-all duration-300 ${
                    isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
                  }`} 
                />
              </div>
            </button>
          </div>

          {/* Enhanced Mobile Navigation */}
          <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}>
            <div className="border-t border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl rounded-b-2xl mx-2 sm:mx-4 mb-4">
              <div className="p-4 sm:p-6 space-y-2">
                {navItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      onNavigate(item.key);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full text-left px-3 sm:px-4 py-3 sm:py-4 rounded-xl font-medium transition-all duration-300 group text-sm sm:text-base ${
                      currentPage === item.key
                        ? "text-cyan-600 dark:text-cyan-400 bg-cyan-50/80 dark:bg-cyan-900/30"
                        : "text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-gray-50/80 dark:hover:bg-gray-700/50"
                    }`}
                  >
                    <item.icon className="text-lg sm:text-xl" />
                    <span className="flex-1">{item.name}</span>
                    <FaArrowRight size={14} className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </button>
                ))}
                
                <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50 space-y-3">
                  {/* Mobile Search and Dark Mode */}
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setSearchOpen(!searchOpen)}
                      className="flex-1 bg-gray-100/80 dark:bg-gray-700/80 hover:bg-gray-200/80 dark:hover:bg-gray-600/80 flex items-center justify-center py-3 rounded-xl transition-all duration-300"
                    >
                      <FaSearch size={16} className="text-gray-600 dark:text-gray-400" />
                    </button>
                    <button 
                      onClick={() => setDarkMode(!darkMode)}
                      className="flex-1 bg-gray-100/80 dark:bg-gray-700/80 hover:bg-gray-200/80 dark:hover:bg-gray-600/80 flex items-center justify-center py-3 rounded-xl transition-all duration-300"
                    >
                      {darkMode ? (
                        <FaSun size={16} className="text-yellow-500" />
                      ) : (
                        <FaMoon size={16} className="text-gray-600" />
                      )}
                    </button>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 sm:py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:shadow-xl flex items-center justify-center space-x-2">
                    <span>Get Quote</span>
                    <FaArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-16 sm:pt-20 px-4">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl p-6 sm:p-8 w-full max-w-2xl shadow-2xl">
            <div className="flex items-center space-x-4">
              <FaSearch size={20} className="sm:text-2xl text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent text-lg sm:text-xl outline-none text-gray-800 dark:text-white placeholder-gray-400"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition-all duration-300 flex-shrink-0"
              >
                <FaTimes size={16} className="sm:text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;