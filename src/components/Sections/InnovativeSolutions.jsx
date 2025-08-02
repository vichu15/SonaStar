import React, { useState, useEffect, useRef } from "react";
import {
  FaUsers,
  FaUser,
  FaGraduationCap,
  FaAward,
  FaArrowRight,
  FaLightbulb,
  FaBullseye,
  FaChartLine,
} from "react-icons/fa";

const InnovativeSolutions = () => {
  const [visibleElements, setVisibleElements] = useState(new Set());
  const [counters, setCounters] = useState({
    smes: 0,
    centers: 0,
    education: 0,
    mentors: 0,
  });
  const elementRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleElements((prev) => new Set([...prev, index]));

            // Trigger counter animation for stats section
            if (index === 2) {
              animateCounters();
            }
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

  const animateCounters = () => {
    const targets = { smes: 200, centers: 30, education: 60, mentors: 120 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounters({
        smes: Math.floor(targets.smes * easeOut),
        centers: Math.floor(targets.centers * easeOut),
        education: Math.floor(targets.education * easeOut),
        mentors: Math.floor(targets.mentors * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const stats = [
    {
      icon: FaUsers,
      value: counters.smes,
      suffix: "+",
      label: "SMEs",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: FaUser,
      value: counters.centers,
      suffix: "+",
      label: "R&D CENTRES",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      icon: FaGraduationCap,
      value: counters.education,
      suffix: "+yrs",
      label: "TECHNICAL EDUCATION",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: FaAward,
      value: counters.mentors,
      suffix: "+",
      label: "INDUSTRY MENTORS",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  const strategyPoints = [
    {
      icon: FaBullseye,
      text: "Defining a clear vision",
    },
    {
      icon: FaChartLine,
      text: "Aligning with the organisation's small, medium, and long-term goals",
    },
    {
      icon: FaLightbulb,
      text: "Creating a strategy to fulfil this set of goals in a phased manner",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Main Hero Section */}
      <div className="grid lg:grid-cols-2 min-h-screen relative z-10">
        {/* Left Section - Blue */}
        <div
          ref={(el) => (elementRefs.current[0] = el)}
          data-index="0"
          className={`relative bg-gradient-to-br from-blue-600/90 via-blue-700/90 to-blue-800/90 backdrop-blur-sm text-white p-12 lg:p-16 flex flex-col justify-center transition-all duration-1000 ${
            visibleElements.has(0)
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-20 left-20 w-32 h-32 border-2 border-white/10 rounded-full animate-spin"
              style={{ animationDuration: "20s" }}
            ></div>
            <div className="absolute bottom-32 right-16 w-24 h-24 bg-white/5 rounded-full animate-pulse"></div>
            <div
              className="absolute top-1/2 right-1/4 w-16 h-16 border border-white/20 rotate-45 animate-bounce"
              style={{ animationDelay: "1s" }}
            ></div>

            {/* Geometric shapes */}
            <div className="absolute top-1/4 right-1/3">
              <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[35px] border-l-transparent border-r-transparent border-b-white/10 animate-pulse"></div>
            </div>
            <div
              className="absolute bottom-1/4 left-1/4 w-20 h-20 border-2 border-white/10 transform rotate-12 animate-spin"
              style={{ animationDuration: "15s" }}
            ></div>
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6">
              <span className="inline-block bg-yellow-400 text-blue-900 px-4 py-2 rounded-full text-sm font-bold tracking-wide animate-pulse">
                WHY SONA STAR
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black leading-tight mb-8 animate-fade-in">
              INNOVATIVE SOLUTIONS WITH
              <span className="block bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                SCIENTIFIC ASSESSMENTS
              </span>
            </h1>

            <p className="text-xl lg:text-2xl leading-relaxed mb-10 text-blue-100">
              Sona Star's innovation brings robust skills and forward-looking
              perspectives to solve customers' challenges. We use proven
              knowledge to make recommendations and provide expert guidance to
              our customers.
            </p>

            <button className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3">
              <span>Read More</span>
              <FaArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Right Section - Yellow */}
        <div
          ref={(el) => (elementRefs.current[1] = el)}
          data-index="1"
          className={`relative bg-gradient-to-br from-yellow-400/90 to-yellow-500/90 backdrop-blur-sm text-gray-900 p-12 lg:p-16 flex flex-col justify-center transition-all duration-1000 delay-300 ${
            visibleElements.has(1)
              ? "translate-x-0 opacity-100"
              : "translate-x-10 opacity-0"
          }`}
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-16 right-16 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
            <div
              className="absolute bottom-20 left-20 w-28 h-28 border-2 border-gray-900/10 rounded-full animate-spin"
              style={{ animationDuration: "25s" }}
            ></div>
            <div
              className="absolute top-1/3 left-1/4 w-6 h-6 bg-gray-900/20 rounded-full animate-bounce"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>

          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl lg:text-4xl font-black mb-8 leading-tight">
              Future-envisioned Business Strategy
            </h2>

            <div className="space-y-6">
              {strategyPoints.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-start space-x-4 transform transition-all duration-700 ${
                      visibleElements.has(1)
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                    style={{ transitionDelay: `${600 + index * 200}ms` }}
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                      <IconComponent className="w-4 h-4 text-yellow-400" />
                    </div>
                    <p className="text-lg font-medium leading-relaxed">
                      {point.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div
        ref={(el) => (elementRefs.current[2] = el)}
        data-index="2"
        className={`bg-gradient-to-r from-gray-800/80 to-gray-900/80 backdrop-blur-sm py-20 px-6 transition-all duration-1000 relative z-10 ${
          visibleElements.has(2)
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className={`text-center group transform transition-all duration-700 hover:-translate-y-2 ${
                    visibleElements.has(2)
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div
                    className={`relative inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
                  >
                    <IconComponent className="w-10 h-10 text-white" />

                    {/* Glow effect */}
                    <div
                      className={`absolute -inset-2 bg-gradient-to-r ${stat.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    ></div>
                  </div>

                  <div
                    className={`text-5xl lg:text-6xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                    {stat.suffix}
                  </div>

                  <div className="text-sm font-bold text-gray-300 tracking-wider">
                    {stat.label}
                  </div>

                  {/* Animated underline */}
                  <div
                    className={`mt-3 mx-auto h-1 bg-gradient-to-r ${
                      stat.color
                    } rounded-full transition-all duration-500 ${
                      visibleElements.has(2) ? "w-12" : "w-0"
                    }`}
                    style={{ transitionDelay: `${index * 200 + 500}ms` }}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InnovativeSolutions;
