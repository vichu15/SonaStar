import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaGooglePlusG,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
      {/* Main Footer Content */}
      <div className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Logo Section */}
            <div className="lg:col-span-1 -ml-4">
              <div className="flex items-center mb-2">
                <div className="relative flex items-center">
                  <img
                    src="/public/Sona-star-logo-1.png"
                    alt="logo"
                    className="h-20 w-auto" // Increased size here
                  />
                </div>
              </div>
            </div>

            {/* Pages Section */}
            <div>
              <h4 className="text-lg font-bold mb-3 text-white">Pages</h4>
              <ul className="space-y-2">
                {["Home", "About Us", "Products", "Contact Us"].map(
                  (item, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-blue-200 hover:text-white transition-colors duration-300 flex items-center"
                      >
                        <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Others Section */}
            <div>
              <h4 className="text-lg font-bold mb-3 text-white">Others</h4>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms & Conditions"].map((item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-blue-200 hover:text-white transition-colors duration-300 flex items-center"
                    >
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address Section */}
            <div>
              <h4 className="text-lg font-bold mb-3 text-white">Address</h4>
              <div className="space-y-3 text-blue-200 text-sm leading-relaxed">
                <div>
                  <p className="font-semibold text-white mb-1">
                    Bangalore Office:
                  </p>
                  <p>
                    Sona Towers, 71 Miller Road, Vasanth Nagar, Bengaluru,
                    Karnataka - 560052
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Salem Office:</p>
                  <p>
                    Sona College of Technology, Junction Main Road, Salem,
                    Tamilnadu - 636005
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-blue-500/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-blue-200 text-sm mb-2 md:mb-0">
            © 2025 Sona Star Innovation Pvt Ltd
          </div>
          <div className="text-blue-200 text-sm mb-2 md:mb-0">
            Developed by{" "}
            <span className="text-yellow-400 font-semibold">Vishwanath</span>
          </div>
          <div className="flex space-x-2">
            {[
              FaFacebookF,
              FaTwitter,
              FaLinkedinIn,
              FaInstagram,
              FaYoutube,
              FaGooglePlusG,
            ].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 bg-blue-500/30 hover:bg-yellow-400 rounded-full flex items-center justify-center text-white hover:text-blue-900 transition-all duration-300 transform hover:scale-110"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
    </footer>
  );
};

export default Footer;
