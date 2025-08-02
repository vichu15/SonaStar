import { Check, Rocket, Award, Target } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function OurChallenges() {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activePoint, setActivePoint] = useState(-1);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleSections(prev => new Set([...prev, index]));
            
            // Trigger achievement points animation after main content
            if (index === 2) {
              setTimeout(() => setActivePoint(0), 500);
              setTimeout(() => setActivePoint(1), 1000);
              setTimeout(() => setActivePoint(2), 1500);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const achievements = [
    {
      icon: Award,
      title: "Legacy of Leadership",
      description: "Sona Valliappa Group has had the patronage of revered leaders including Gandhiji and Dr APJ Abdul Kalam, with invisible hands continuing to guide our growth trajectory.",
      gradient: "from-amber-400 to-orange-500"
    },
    {
      icon: Rocket,
      title: "IT Revolution Pioneer",
      description: "The first IT revolution in India started at the Sona Towers, marking our position as technology innovators.",
      gradient: "from-blue-400 to-indigo-500"
    },
    {
      icon: Target,
      title: "Space Mission Contributor",
      description: "ISRO - We supplied the BLDC motor for CHANDRAYAAN 3 mission, contributing to India's space exploration success.",
      gradient: "from-emerald-400 to-teal-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black py-20 px-6 relative overflow-hidden">
      {/* Dynamic Background with Parallax */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated mesh background */}
        <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-1/4">
          <div 
            className="w-16 h-16 border-2 border-blue-300/40 rotate-45 animate-spin"
            style={{ animationDuration: '20s' }}
          ></div>
        </div>
        <div className="absolute bottom-1/3 left-1/5">
          <div 
            className="w-12 h-12 bg-gradient-to-br from-purple-300/30 to-blue-300/30 rounded-full animate-bounce"
            style={{ animationDuration: '4s' }}
          ></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* Hero Header */}
        <div 
          ref={(el) => (sectionRefs.current[0] = el)}
          data-index="0"
          className={`text-center mb-20 transition-all duration-1000 ${
            visibleSections.has(0) 
              ? 'translate-y-0 opacity-100' 
              : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative inline-block">
            <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 mb-6 relative">
              YOUR PROBLEM,
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                OUR CHALLENGE
              </span>
            </h1>
            {/* Animated underline */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 rounded-full transition-all duration-1000 delay-500" 
                 style={{ width: visibleSections.has(0) ? '120px' : '0px' }}></div>
          </div>
          <p className="text-xl text-gray-200 mt-8 max-w-2xl mx-auto">

            Transforming challenges into opportunities with over a century of innovation
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column - Visual Elements */}
          <div 
            ref={(el) => (sectionRefs.current[1] = el)}
            data-index="1"
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              visibleSections.has(1) 
                ? 'translate-x-0 opacity-100' 
                : '-translate-x-10 opacity-0'
            }`}
          >
            {/* Hero Image Card */}
            <div className="group relative bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img src="/src/assets/Untitled-3.jpg" alt="" />
            </div>

            {/* Floating Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "100+", label: "Years Legacy", delay: "delay-500" },
                { value: "125+", label: "Years Mastery", delay: "delay-700" }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className={`group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${stat.delay} ${
                    visibleSections.has(1) ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                  <div className="w-full h-1 bg-gray-200 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div 
            ref={(el) => (sectionRefs.current[2] = el)}
            data-index="2"
            className={`space-y-10 transition-all duration-1000 delay-500 ${
              visibleSections.has(2) 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-10 opacity-0'
            }`}
          >
            {/* Quote Section */}
            <div className="relative bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-8 shadow-lg border border-white/50">
              <div className="absolute top-4 left-4 text-6xl text-blue-500/20 font-serif">"</div>
              <div className="absolute bottom-4 right-4 text-6xl text-blue-500/20 font-serif rotate-180">"</div>
              <p className="text-lg text-gray-700 leading-relaxed relative z-10 italic">
                We are part of the century-old, prestigious 'Sona Valliappa Group'. We are pioneers in research and development, realty, plantations, technology and consultancy services.
              </p>
            </div>

            {/* Leadership Section */}
            <div className="space-y-6">
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  100+ Years of Leadership in
                  <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Value-Based Business
                  </span>
                </h2>
                <div className="absolute -bottom-2 left-0 w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              </div>
            </div>

            {/* Education Mastery */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                125+ years of combined Mastery
                <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  in the Education Industry
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* Achievement Points */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-center text-white mb-12">
            Our Proud Achievements
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              const isActive = activePoint >= index;
              
              return (
                <div
                  key={index}
                  className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 transform ${
                    isActive 
                      ? 'translate-y-0 opacity-100 scale-100' 
                      : 'translate-y-8 opacity-0 scale-95'
                  } hover:-translate-y-2`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  {/* Gradient border effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${achievement.gradient} rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500`}></div>
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-r ${achievement.gradient} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {achievement.description}
                    </p>
                    
                    {/* Check mark */}
                    <div className={`absolute top-4 right-4 w-8 h-8 bg-gradient-to-r ${achievement.gradient} rounded-full flex items-center justify-center transform transition-all duration-500 ${
                      isActive ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
                    }`}>
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="group relative inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <button className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white px-10 py-4 rounded-2xl font-bold text-lg transform group-hover:scale-105 transition-all duration-300 shadow-xl">
              <span className="flex items-center space-x-3">
                <span>Discover Our Legacy</span>
                <Rocket className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}