import React, { useState, useEffect, useRef } from "react";
import { FaArrowLeft, FaArrowRight, FaPlayCircle, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const SectorExpertsPage = () => {
  const [visibleElements, setVisibleElements] = useState(new Set());
  const [currentExpert, setCurrentExpert] = useState(0);
  const elementRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleElements(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3 }
    );

    elementRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const experts = [
    {
      id: 1,
      name: "Dr. B Sathyabhama",
      title: "Computer Science & Engineering",
      experience: "27+ years of experience in the field of Computer Science & Engineering",
      image: "/src/assets/SectorExpertsPage-img-2.webp",
      achievements: [
        "She was in charge of the Apple Lab for undergraduate students to develop iOS app development projects. She collaborated internationally for developing the app for English Learning Children through Artificial Intelligence & Machine Learning.",
        "She served as secretary for CSI Salem Chapter.",
        "She has been awarded 'The Best Women Engineer Award' by the Institution of Engineers."
      ],
      specialization: "Computer Science & Engineering"
    },
    {
      id: 2,
      name: "Dr. S. Padma",
      title: " Electrical and Electronics Engineering",
      experience: "33+ years in the field of Electrical and Electronics Engineering",
      image: "/src/assets/SectorExpertsPage-img-1.png",
      achievements: [
        " She is a BEE certified Energy Auditor.",
        " Co-PI for Solar Food Processing project in Women Technology Partk.",
        " Received AICTE’s Lilavati Award 2020 on the theme women entrepreneurship, “ISTE – Periyar Award for the Best Engineering College Teacher” and “Best Woman Engineer Award” from IE(I) Salem Local Chapter"
      ],
      specialization: "Electrical and Electronics Engineering"
    },
    {
      id: 3,
      name: "Dr. R.S Sabeenian",
      title: "Artificial Intelligence and Machine Learning",
      experience: "19+ years of experience in Artificial Intelligence and Machine Learning",
      image: "/src/assets/SectorExpertsPage-img-3.webp",
      achievements: [
        " Received, ‘ETE Biman Behari Sen Memorial Award’ for outstanding contributions in the emerging areas of Electronics and Telecommunication with emphasis on R&D by Institution of Electronics and Telecommunication Engineers (IETE).",
        "Principal Investigator of the project titled ‘Fabric Defect Detection in Handloom Cottage Silk Industries’ sanctioned under the Research Promotion Scheme (RPs) of AICTE.",
        " He worked for ‘Digitalization of Hand Written Classical Tamil Language using Image Processing Technique’ project for the Tamil Nadu State Council for Science & Technology, Tamil Nadu Government."
      ],
      specialization: "Artificial Intelligence and Machine Learning"
    },
    {
      id: 4,
      name: "Dr. S. Prabakar",
      title: "Biotechnology & Biomedical Engineering",
      experience: "19+ years of experience in biomedical engineering, RoP and IoMT",
      image: "/src/assets/SectorExpertsPage-img-4.png",
      achievements: [
        "Experience in the development of Intelligent, Low-cost, Wide Field Retinopathy of Prematurity (RoP) Screening System with Telemedicine Applications.",
        "Worked on Internet of Medical Things (IoMT) Enabled Cognitive Technology-based Screening Tool for Early Postnatal Prediction of Retinopathy of Prematurity (RoP).",
        "Wearable Healthcare Technology."
      ],
      specialization: "biomedical engineering, RoP and IoMT"
    },
    {
      id: 5,
      name: "Dr. J. Akilandeswari",
      title: "Artificial Intelligence, Blockchain",
      experience: "19+ years of experience in Artificial Intelligence, Blockchain",
      image: "/src/assets//SectorExpertsPage-img-5.webp",
      achievements: [
        "Pioneered breakthrough research in gene therapy for rare diseases affecting over 10,000 patients.Currently working in Block chain technology.",
        "Executed projects in the development of deep learning algorithms for assisting differently abled.",
        "As part of Industrial consultancy, she has contributed in more than 20 application developments in the domains of ML, mobile app and blockchain"
      ],
      specialization: "Artificial Intelligence, Blockchain"
    }
  ];

  const nextExpert = () => {
    setCurrentExpert((prev) => (prev + 1) % experts.length);
  };

  const prevExpert = () => {
    setCurrentExpert((prev) => (prev - 1 + experts.length) % experts.length);
  };

  const currentExpertData = experts[currentExpert];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-900/60"></div>
      </div>

      {/* Animated Network Pattern Overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="network" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#60A5FA" opacity="0.6">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite"/>
              </circle>
              <line x1="50" y1="50" x2="100" y2="0" stroke="#60A5FA" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="100" y2="50" stroke="#60A5FA" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="100" y2="100" stroke="#60A5FA" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="50" y2="100" stroke="#60A5FA" strokeWidth="1" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#network)"/>
        </svg>
      </div>

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-blue-300/20 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-blue-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/6 w-16 h-16 border border-blue-200/30 rotate-45 animate-bounce" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Section - Title and Navigation */}
            <div 
              ref={(el) => (elementRefs.current[0] = el)}
              data-index="0"
              className={`transition-all duration-1000 ${
                visibleElements.has(0) ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
              }`}
            >
              <div className="mb-8">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight mb-6">
                  MEET OUR 
                  <span className="block bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">
                    SECTOR-SPECIFIC
                  </span>
                  <span className="block text-white">EXPERTS</span>
                </h1>
                
                <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-8 py-3 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Know More
                </button>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center space-x-4">
                <button 
                  onClick={prevExpert}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
                >
                  <FaArrowLeft className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-300" />
                </button>
                
                <div className="flex space-x-2">
                  {experts.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentExpert(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentExpert 
                          ? 'bg-yellow-400 w-8' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={nextExpert}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
                >
                  <FaArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>

            {/* Right Section - Expert Card */}
            <div 
              ref={(el) => (elementRefs.current[1] = el)}
              data-index="1"
              className={`transition-all duration-1000 ${
                visibleElements.has(1) ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}
            >
              <div className="relative">
                {/* Expert Card */}
                <div className="bg-gradient-to-br from-blue-600/90 to-blue-700/90 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-500">
                  
                  {/* Expert Image */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 mx-auto relative">
                      <img 
                        src={currentExpertData.image}
                        alt={currentExpertData.name}
                        className="w-full h-full rounded-full object-cover border-4 border-white/30"
                      />
                      <div className="absolute -inset-1 bg-gradient-to-r  rounded-full blur opacity-30 animate-pulse"></div>
                    </div>
                  </div>

                  {/* Expert Info */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{currentExpertData.name}</h3>
                    <p className="text-yellow-300 font-semibold text-lg mb-3">{currentExpertData.title}</p>
                    <p className="text-blue-100 text-sm leading-relaxed">{currentExpertData.experience}</p>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-4 mb-6">
                    {currentExpertData.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-blue-900 font-bold text-sm">
                          {index + 1}
                        </div>
                        <p className="text-blue-100 text-sm leading-relaxed">{achievement}</p>
                      </div>
                    ))}
                  </div>

                  {/* Specialization Badge */}
                  <div className="text-center">
                    <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 px-4 py-2 rounded-full text-sm font-bold">
                      {currentExpertData.specialization}
                    </span>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4 mt-6">
                    <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                      <FaLinkedin className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                      <FaTwitter className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                      <FaEnvelope className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Floating Elements around Card */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-300/30 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Section */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/95 to-transparent backdrop-blur-sm py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="text-3xl font-black text-yellow-400 mb-2">50+</div>
              <div className="text-sm font-semibold">Industry Experts</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-black text-yellow-400 mb-2">25+</div>
              <div className="text-sm font-semibold">Sectors Covered</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-black text-yellow-400 mb-2">1000+</div>
              <div className="text-sm font-semibold">Projects Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectorExpertsPage;