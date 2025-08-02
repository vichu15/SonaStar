import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=1080&fit=crop",
    title: "Achieve unparalleled scalability & growth.",
    description: "Understand your core strengths better to boost your revenue through our process analytics services.",
    accent: "from-blue-600 to-purple-600",
    textAccent: "text-blue-400"
  },
  {
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&h=1080&fit=crop",
    title: "Flexible and cost-effective project-based consulting",
    description: "Tailor-made solutions for your time & budget specific projects.",
    accent: "from-emerald-600 to-teal-600",
    textAccent: "text-emerald-400"
  },
  {
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1920&h=1080&fit=crop",
    title: "Gain better visualization and interpretation of your business' data.",
    description: "Be data-empowered and have more control over the entire business flow and workflow.",
    accent: "from-orange-600 to-red-600",
    textAccent: "text-orange-400"
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const intervalRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && !isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, isHovered]);

  // Mouse tracking for parallax effect (disabled on mobile)
  const handleMouseMove = (e) => {
    if (isMobile) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  // Touch handlers for swipe functionality
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div 
      className="relative h-screen w-full overflow-hidden bg-black touch-manipulation"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background slides with parallax effect */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
            style={{
              transform: index === currentSlide && !isMobile
                ? `translate(${(mousePosition.x - 0.5) * 20}px, ${(mousePosition.y - 0.5) * 20}px) scale(1.05)`
                : "translate(0, 0) scale(1.05)"
            }}
          >
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.accent} opacity-60`} />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
      </div>

      {/* Floating particles effect (reduced on mobile) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(isMobile ? 10 : 20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Navigation arrows - hidden on mobile, adjusted for tablet */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 lg:left-8 top-1/2 transform -translate-y-1/2 z-30 group hidden sm:block"
      >
        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:border-white/40">
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white group-hover:text-white/90" />
        </div>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 lg:right-8 top-1/2 transform -translate-y-1/2 z-30 group hidden sm:block"
      >
        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:border-white/40">
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white group-hover:text-white/90" />
        </div>
      </button>

      {/* Play/Pause control - responsive positioning */}
      <button
        onClick={togglePlayPause}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8 z-30 group"
      >
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110">
          {isPlaying ? (
            <Pause className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          ) : (
            <Play className="w-4 h-4 sm:w-5 sm:h-5 text-white ml-0.5" />
          )}
        </div>
      </button>

      {/* Main content with responsive typography and spacing */}
      <div className="relative z-20 flex items-center min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
          <div className="max-w-4xl">
            {/* Animated accent line */}
            <div className={`w-12 sm:w-16 lg:w-20 h-0.5 sm:h-1 bg-gradient-to-r ${currentSlideData.accent} mb-4 sm:mb-6 lg:mb-8 transform transition-all duration-1000`} />
            
            {/* Title with responsive typography */}
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light leading-tight mb-4 sm:mb-6 lg:mb-8 tracking-tight">
              <span className="block overflow-hidden">
                <span 
                  className="block transform transition-all duration-1000 ease-out"
                  style={{
                    transform: `translateY(${currentSlide * 100}px)`,
                    animation: "slideUp 1s ease-out"
                  }}
                >
                  {currentSlideData.title.split(' ').map((word, index) => (
                    <span 
                      key={index}
                      className="inline-block mr-2 sm:mr-3 lg:mr-4 transform transition-all duration-500"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animation: "fadeInUp 0.8s ease-out forwards"
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </h1>

            {/* Description with responsive glassmorphism background */}
            <div className="relative mb-6 sm:mb-8 lg:mb-12">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-white/10" />
              <p className="relative text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-2xl p-4 sm:p-6 lg:p-8 font-light">
                {currentSlideData.description}
              </p>
            </div>

            {/* Enhanced CTA buttons with responsive layout */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <button className="group relative overflow-hidden bg-white text-black font-semibold px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 rounded-full text-base sm:text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl touch-manipulation">
                <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                  Know More 
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className={`absolute inset-0 bg-gradient-to-r ${currentSlideData.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </button>
              
              <button className="group border-2 border-white/30 text-white font-semibold px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 rounded-full text-base sm:text-lg transition-all duration-500 hover:bg-white/10 hover:border-white/60 backdrop-blur-sm touch-manipulation">
                <span className="flex items-center justify-center gap-2 sm:gap-3">
                  Learn More
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators with responsive positioning */}
      <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex space-x-2 sm:space-x-3 lg:space-x-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="group relative touch-manipulation"
            >
              <div className={`w-8 sm:w-10 lg:w-12 h-1 sm:h-1.5 lg:h-2 rounded-full transition-all duration-500 ${
                index === currentSlide ? 'bg-white' : 'bg-white/30'
              }`}>
                {index === currentSlide && isPlaying && (
                  <div 
                    className="h-full bg-white rounded-full transition-all duration-5000 ease-linear"
                    style={{
                      width: '100%',
                      animation: 'progress 5s linear'
                    }}
                  />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Slide counter with responsive sizing */}
      <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 right-4 sm:right-6 lg:right-8 z-30">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3">
          <span className="text-white text-xs sm:text-sm font-medium">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Mobile swipe indicator */}
      {isMobile && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-30 sm:hidden">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
            <span className="text-white/70 text-xs">Swipe to navigate</span>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        /* Disable text selection on mobile for better touch experience */
        @media (max-width: 767px) {
          * {
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
          }
        }
      `}</style>
    </div>
  );
}