import React, { useState, useEffect } from "react";
import { FaGlobe } from "react-icons/fa";

const GlobalPartnersPage = () => {
  const [setCurrentSlide] = useState(0);

  const partners = [
    {
      name: "abc",
      logo: "/src/assets/partner-1.png",
      category: "Technology Solutions",
      partnership: "Since 2019",
    },
    {
      name: "efg",
      logo: "/src/assets/partner-3.png",
      category: "Government Initiative",
      partnership: "Since 2020",
    },
    {
      name: "hij",
      logo: "/src/assets/partner-5.png",
      category: "Healthcare & Research",
      partnership: "Since 2018",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(partners.length / 2));
    }, 4000);
    return () => clearInterval(timer);
  }, [partners.length]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black py-20 px-6 relative overflow-hidden">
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

        {/* Main Content */}
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                <FaGlobe className="w-8 h-8 text-white" />
              </div>

              <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 tracking-tight">
                OUR GLOBAL PARTNERS
              </h1>

              <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Collaborating with industry leaders worldwide to deliver
                exceptional solutions and drive innovation across sectors.
              </p>
            </div>

            {/* Infinite Marquee */}
            <div className="mt-20">
              <h2 className="text-2xl font-bold text-white text-center mb-8">
                Trusted by Leading Organizations
              </h2>

              <div className="overflow-hidden w-full relative max-w-5xl mx-auto select-none">
                <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
                <div
                  className="marquee-inner flex will-change-transform min-w-[200%]"
                  style={{ animationDuration: "25s" }}
                >
                  <div className="flex items-center">
                    {[...partners, ...partners].map((partner, index) => (
                      <div key={index} className="mx-8 flex-shrink-0">
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="h-16 w-32 object-cover rounded-lg bg-white/90 p-2"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Become Our Partner
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GlobalPartnersPage;
