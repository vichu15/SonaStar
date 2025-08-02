import React, { useState, useEffect, useRef } from "react";
import {
  FaLightbulb,
  FaUsers,
  FaPalette,
  FaGraduationCap,
  FaLanguage,
  FaFlask,
  FaArrowRight,
} from "react-icons/fa";

const OurServices = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleCards((prev) => [...new Set([...prev, index])]);
            }, index * 200);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: "Consultancy",
      icon: FaLightbulb,
      gradient: "from-amber-400 via-orange-500 to-red-500",
      shadowColor: "shadow-amber-500/25",
      items: [
        "Solution Expertise & Advisory Services",
        "Creating a Business Plan",
        "Business Requirement Analysis",
        "Process Re-engineering",
        "Solution Mapping",
        "Start-up Ecosystem & Support",
      ],
    },
    {
      title: "Outsourcing",
      icon: FaUsers,
      gradient: "from-violet-400 via-purple-500 to-indigo-600",
      shadowColor: "shadow-violet-500/25",
      items: [
        "Body shopping",
        "Temporary Staffing",
        "Contract-to-Hire",
        "Permanent Hiring Model",
        "Co-working Space",
        "Business Incubation Services",
        "Gig Economy Platform",
      ],
    },
    {
      title: "Design Engineering",
      icon: FaPalette,
      gradient: "from-emerald-400 via-teal-500 to-cyan-600",
      shadowColor: "shadow-emerald-500/25",
      items: [
        "Web Creative Design & Development",
        "Customised Product Solutions",
        "Specialised Media Works",
        "3D Experience, Catia, ProE, Solidworks",
        "Rivet Software – BMS",
      ],
    },
    {
      title: "Training & Skilling",
      icon: FaGraduationCap,
      gradient: "from-pink-400 via-rose-500 to-red-500",
      shadowColor: "shadow-pink-500/25",
      items: [
        "Industry Refresher Training",
        "Upskilling Programs",
        "Reskilling Initiatives",
        "Train The Tutor (TTT)",
        "Technical Training for Non-Technical Staff",
        "MS-WEP training",
        "Certification Programs",
      ],
    },
    {
      title: "Linguistic Services",
      icon: FaLanguage,
      gradient: "from-blue-400 via-indigo-500 to-purple-600",
      shadowColor: "shadow-blue-500/25",
      items: [
        "Spoken & Written Language Training",
        "Industry Interpretation Services",
        "Translation for Business Communication",
        "Trained Manpower Staffing",
        "Delegation Visit Escort Services",
        "Remote Online Language Support",
      ],
    },
    {
      title: "R & D",
      icon: FaFlask,
      gradient: "from-lime-400 via-green-500 to-emerald-600",
      shadowColor: "shadow-lime-500/25",
      items: [
        "Nanotechnology Research",
        "Civil Engineering Innovation",
        "Sensor-based Technology",
        "Fashion Technology Development",
        "Healthcare & Wellness Solutions",
        "Expert Consultation Services",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black py-20 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="relative inline-block">
            <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 mb-6 relative">
              Our Services
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            </h1>
          </div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Innovative solutions designed to transform your business landscape
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isVisible = visibleCards.includes(index);
            const isHovered = hoveredCard === index;

            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-700 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-20 opacity-0"
                } ${
                  isHovered
                    ? `transform hover:-translate-y-2 ${service.shadowColor} shadow-2xl scale-105`
                    : "hover:shadow-xl hover:shadow-white/10"
                }`}
              >
                {/* Gradient Border Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.gradient} rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500`}></div>
                
                {/* Card Content */}
                <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-3xl h-full">
                  {/* Header Section */}
                  <div className="p-8 pb-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`relative p-4 rounded-2xl bg-gradient-to-r ${service.gradient} transform transition-all duration-500 ${
                        isHovered ? "rotate-12 scale-110" : "group-hover:rotate-6 group-hover:scale-105"
                      }`}>
                        <IconComponent className="text-2xl text-white" />
                        {isHovered && (
                          <div className={`absolute -inset-2 bg-gradient-to-r ${service.gradient} rounded-2xl blur-md opacity-50`}></div>
                        )}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {service.title}
                        </h3>
                        <div className={`h-0.5 bg-gradient-to-r ${service.gradient} rounded-full transition-all duration-500 ${
                          isHovered ? "w-20" : "w-12"
                        }`}></div>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="px-8 pb-8">
                    <ul className="space-y-4">
                      {service.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className={`flex items-start space-x-3 text-gray-300 transition-all duration-500 ${
                            isHovered ? "translate-x-2 text-white" : ""
                          }`}
                          style={{
                            transitionDelay: `${itemIndex * 100}ms`,
                          }}
                        >
                          <div className={`mt-2 w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} flex-shrink-0 transition-all duration-300 ${
                            isHovered ? "scale-125 shadow-lg" : ""
                          }`}></div>
                          <span className="text-sm leading-relaxed font-medium">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Floating Orbs */}
                  {isHovered && (
                    <>
                      <div className={`absolute top-4 right-4 w-3 h-3 bg-gradient-to-r ${service.gradient} rounded-full opacity-60`}
                           style={{ animation: 'float 3s ease-in-out infinite' }}></div>
                      <div className={`absolute bottom-4 left-4 w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full opacity-40`}
                           style={{ animation: 'float 3s ease-in-out infinite 1.5s' }}></div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

       
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default OurServices;