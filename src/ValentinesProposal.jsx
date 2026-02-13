import React, { useState, useEffect } from 'react';
import img1 from './assets/1.jpeg'
import img2 from './assets/2.jpeg'
import img3 from './assets/3.jpeg'
import img4 from './assets/4.jpeg'
import img5 from './assets/5.jpeg'
import img6 from './assets/6.jpeg'
import img7 from './assets/7.jpeg'
import img8 from './assets/8.jpeg'

export default function ValentinesProposal() {
  const [currentPage, setCurrentPage] = useState('intro');
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [showMemories, setShowMemories] = useState(false);

  

  useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth' // remove 'smooth' if you want instant scroll
  });
}, [currentPage]);


  const handleNoHover = () => {
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    setNoButtonPosition({ x: randomX, y: randomY });
    
    setYesButtonSize(prev => Math.min(prev + 0.2, 3));
    setNoButtonSize(prev => Math.max(prev - 0.1, 0.5));
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setShowConfetti(true);
    
    const newHearts = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2
    }));
    setHearts(newHearts);

    // Auto transition to memories page after 3 seconds
    setTimeout(() => {
      setShowMemories(true);
    }, 3000);
  };

  const memories = [
    {
      title: "Our First Meeting",
      description: "The day everything changed...",
      image : img2,
      placeholder: "Add your favorite photo from when you first met"
    },
    {
      title: "Best Adventures Together",
      description: "All the amazing places we've explored",
      image: img8,
      placeholder: "Add a photo from your favorite trip together"
    },
    {
      title: "Silly Moments",
      description: "When we can't stop laughing",
      image:img5,
      placeholder: "Add a funny photo of you two"
    },
    {
      title: "Cozy Times",
      image:img6,

      description: "Just us, being perfectly us",
      placeholder: "Add a sweet candid moment"
    }
  ];

  const reasons = [
    { emoji: "😊", text: "Your beautiful smile lights up my world" },
    { emoji: "❤️", text: "The way you care about everyone around you" },
    { emoji: "✨", text: "How you make ordinary moments magical" },
    { emoji: "🌟", text: "Your incredible kindness and warmth" },
    { emoji: "💫", text: "The way you understand me like no one else" },
    { emoji: "🎵", text: "How we can talk for hours about anything" },
    { emoji: "🌈", text: "You make every day brighter" },
    { emoji: "💕", text: "Simply everything about you!" }
  ];

  const DecorationLayer = () => (
    <>
      {/* Animated background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Decorative corner elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-4 left-4 transform -rotate-12 animate-float">
          <div className="text-6xl md:text-8xl drop-shadow-lg">🧸</div>
          <div className="absolute -right-2 -bottom-2 text-4xl animate-spin-slow">🌹</div>
        </div>

        <div className="absolute top-4 right-4 transform rotate-12 animate-float" style={{animationDelay: '1s'}}>
          <div className="text-5xl md:text-7xl drop-shadow-lg">🌸</div>
          <div className="absolute -left-3 top-0 text-4xl">🌺</div>
        </div>

        <div className="absolute bottom-4 left-4 transform -rotate-6 animate-float" style={{animationDelay: '0.5s'}}>
          <div className="text-5xl md:text-7xl drop-shadow-lg">💐</div>
          <div className="absolute -right-4 top-2 text-3xl animate-pulse">🌹</div>
        </div>

        <div className="absolute bottom-4 right-4 transform rotate-6 animate-float" style={{animationDelay: '1.5s'}}>
          <div className="text-6xl md:text-8xl drop-shadow-lg">🧸</div>
          <div className="absolute -left-2 top-0 text-4xl animate-bounce">💖</div>
        </div>

        {/* Floating flowers */}
        <div className="absolute top-1/4 left-2 text-4xl animate-float" style={{animationDelay: '0.3s'}}>🌹</div>
        <div className="absolute top-1/3 right-2 text-4xl animate-float" style={{animationDelay: '0.8s'}}>🌺</div>
        <div className="absolute top-2/3 left-2 text-4xl animate-float" style={{animationDelay: '1.2s'}}>🌸</div>
        <div className="absolute top-3/4 right-2 text-4xl animate-float" style={{animationDelay: '1.7s'}}>🌹</div>
        <div className="absolute top-1/2 left-8 text-3xl animate-float" style={{animationDelay: '0.6s'}}>🌺</div>
        <div className="absolute top-1/2 right-8 text-3xl animate-float" style={{animationDelay: '1.4s'}}>🌸</div>
      </div>
    </>
  );

  // Intro Page
  if (currentPage === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 flex items-center justify-center p-4 overflow-hidden relative">
        <DecorationLayer />
        
        <div className="relative z-10 text-center max-w-2xl">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-8 border-pink-200 relative">
            {/* Photo placeholder - Main couple photo */}
            <div className="mb-8 relative">
              <div className="w-64 h-64 mx-auto bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center border-8 border-white shadow-xl overflow-hidden">
  <img
  src={img4}
    alt="Us together"
    className="w-full h-full object-cover"
  />
</div>

              <div className="absolute -bottom-4 -right-4 text-6xl animate-bounce">💕</div>
              <div className="absolute -top-4 -left-4 text-6xl animate-bounce" style={{animationDelay: '0.5s'}}>✨</div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
              Hey Beautiful! 💕
            </h1>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              I made something special for you... 
              <br/>Click below to see it! 🎁
            </p>

            <button
              onClick={() => setCurrentPage('question')}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-2xl font-bold rounded-full shadow-lg hover:shadow-2xl hover:from-pink-600 hover:to-red-600 transform hover:scale-110 transition-all duration-300 active:scale-95"
            >
              Open My Heart 💝
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Question Page
  if (currentPage === 'question' && !yesClicked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 flex items-center justify-center p-4 overflow-hidden relative">
        <DecorationLayer />
        
        <div className="relative z-10 text-center max-w-2xl">
          <div className="absolute -top-12 -left-12 text-7xl animate-bounce" style={{animationDelay: '0.5s'}}>🧸</div>
          <div className="absolute -top-12 -right-12 text-7xl animate-bounce" style={{animationDelay: '1s'}}>🧸</div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 transform hover:scale-105 transition-all duration-300 border-8 border-pink-200 relative">
            <div className="absolute -top-6 -left-6 text-5xl transform rotate-45 animate-pulse">🌹</div>
            <div className="absolute -top-6 -right-6 text-5xl transform -rotate-45 animate-pulse" style={{animationDelay: '0.5s'}}>🌹</div>
            <div className="absolute -bottom-6 -left-6 text-5xl transform -rotate-45 animate-pulse" style={{animationDelay: '1s'}}>🌺</div>
            <div className="absolute -bottom-6 -right-6 text-5xl transform rotate-45 animate-pulse" style={{animationDelay: '1.5s'}}>🌺</div>
            
            <div className="mb-8 relative">
              <div className="text-8xl animate-bounce inline-block">💝</div>
              <div className="absolute -top-4 -right-4 text-4xl animate-spin-slow">✨</div>
              <div className="absolute -bottom-4 -left-4 text-4xl animate-spin-slow" style={{animationDelay: '1s'}}>✨</div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
              Will You Be My Valentine?
            </h1>
            
            <p className="text-xl text-gray-700 mb-12 italic">
              I've been waiting to ask you this... 💕
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative min-h-[120px]">
              <button
                onClick={handleYesClick}
                style={{ transform: `scale(${yesButtonSize})` }}
                className="px-12 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-2xl font-bold rounded-full shadow-lg hover:shadow-2xl hover:from-pink-600 hover:to-red-600 transform hover:scale-110 transition-all duration-300 active:scale-95 z-20"
              >
                Yes! 💖
              </button>

              <button
                onMouseEnter={handleNoHover}
                style={{
                  transform: `scale(${noButtonSize})`,
                  position: noButtonPosition.x !== 0 ? 'fixed' : 'relative',
                  left: noButtonPosition.x !== 0 ? `${noButtonPosition.x}px` : 'auto',
                  top: noButtonPosition.y !== 0 ? `${noButtonPosition.y}px` : 'auto',
                }}
                className="px-12 py-4 bg-gray-300 text-gray-600 text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                No 😢
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-8 italic">
              (Hint: The "No" button is a bit shy... 😉)
            </p>
          </div>
        </div>

        {showConfetti && hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-6xl pointer-events-none animate-float-up"
            style={{
              left: `${heart.left}%`,
              bottom: '-100px',
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    );
  }

  // Success Page (shows briefly)
  if (currentPage === 'question' && yesClicked && !showMemories) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 flex items-center justify-center p-4 overflow-hidden relative">
        <DecorationLayer />
        
        <div className="relative z-10 text-center max-w-3xl">
          <div className="absolute -top-16 left-1/4 text-8xl animate-bounce">🧸</div>
          <div className="absolute -top-16 right-1/4 text-8xl animate-bounce" style={{animationDelay: '0.3s'}}>🧸</div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 transform animate-bounce-in border-8 border-pink-300 relative">
            <div className="mb-8">
              <div className="text-9xl mb-4 animate-bounce">🎉</div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
                Yay! 💕
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                You made me the happiest! 
              </p>
            </div>
          </div>
        </div>

        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-6xl pointer-events-none animate-float-up"
            style={{
              left: `${heart.left}%`,
              bottom: '-100px',
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    );
  }

  // Memories Gallery Page
  if ((currentPage === 'question' && showMemories) || currentPage === 'memories') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 p-4 md:p-8 overflow-auto relative">
        <DecorationLayer />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
              Our Beautiful Memories 📸
            </h1>
            <p className="text-xl text-gray-700">Every moment with you is precious</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {memories.map((memory, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border-4 border-pink-200 transform hover:scale-105 transition-all duration-300">
                {/* Photo placeholder */}
              <div className="w-full h-[500px] rounded-2xl mb-4 border-4 border-white shadow-lg overflow-hidden">
  <img
    src={memory.image} // change per memory
    alt={memory.title}
    className="w-full h-full object-cover"
  />
</div>

                
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{memory.title}</h3>
                <p className="text-gray-600 italic">{memory.description}</p>
                
                {/* Decorative elements */}
                <div className="flex justify-center gap-2 mt-4">
                  <span className="text-2xl animate-pulse">💕</span>
                  <span className="text-2xl animate-pulse" style={{animationDelay: '0.3s'}}>✨</span>
                  <span className="text-2xl animate-pulse" style={{animationDelay: '0.6s'}}>💕</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setCurrentPage('reasons')}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-2xl hover:from-pink-600 hover:to-red-600 transform hover:scale-110 transition-all duration-300 active:scale-95"
            >
              See Why I Love You 💖
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Reasons I Love You Page
  if (currentPage === 'reasons') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 p-4 md:p-8 overflow-auto relative">
        <DecorationLayer />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-8xl mb-4 animate-bounce">💝</div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
              Why I Love You
            </h1>
            <p className="text-xl text-gray-700">Let me count the ways...</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {reasons.map((reason, index) => (
              <div 
                key={index} 
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border-4 border-pink-200 transform hover:scale-105 transition-all duration-300 hover:border-pink-300"
                style={{
                  animation: `fadeIn 0.5s ease-in ${index * 0.1}s both`
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl flex-shrink-0">{reason.emoji}</div>
                  <p className="text-lg text-gray-800 leading-relaxed">{reason.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setCurrentPage('final')}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-2xl hover:from-pink-600 hover:to-red-600 transform hover:scale-110 transition-all duration-300 active:scale-95"
            >
              One More Thing... 💌
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Final Love Letter Page
  if (currentPage === 'final') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-purple-100 flex items-center justify-center p-4 overflow-hidden relative">
        <DecorationLayer />
        
        <div className="relative z-10 max-w-3xl">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-8 border-pink-300 relative">
            {/* Decorative teddies */}
            <div className="absolute -top-12 left-1/4 text-7xl animate-bounce">🧸</div>
            <div className="absolute -top-12 right-1/4 text-7xl animate-bounce" style={{animationDelay: '0.5s'}}>🧸</div>
            
            {/* Corner flowers */}
            <div className="absolute -top-8 -left-8 text-6xl animate-spin-slow">🌹</div>
            <div className="absolute -top-8 -right-8 text-6xl animate-spin-slow" style={{animationDelay: '1s'}}>🌺</div>
            <div className="absolute -bottom-8 -left-8 text-6xl animate-spin-slow" style={{animationDelay: '0.5s'}}>🌸</div>
            <div className="absolute -bottom-8 -right-8 text-6xl animate-spin-slow" style={{animationDelay: '1.5s'}}>🌹</div>

            {/* Large photo placeholder for couple photo */}
            <div className="mb-8">
              <div className="w-full h-[500px] bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden">
              <img
    src={img1} // change per memory
 
    className="w-full h-full object-cover"
  />
              </div>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
                Forever & Always 💕
              </h1>
            </div>

            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 mb-8 border-4 border-pink-200">
              <div className="text-center mb-4 text-5xl">💌</div>
              <p className="text-xl text-gray-800 leading-relaxed mb-4">
                Thank you for saying yes and making this Valentine's Day the most special one ever. 
              </p>
              <p className="text-xl text-gray-800 leading-relaxed mb-4">
                Every moment with you is a treasure, and I can't wait to create a million more memories together.
              </p>
              <p className="text-2xl text-gray-800 leading-relaxed font-bold">
                You're my everything. Happy Valentine's Day, my love! ❤️
              </p>
            </div>

            <div className="flex justify-center gap-3 text-5xl mb-6">
              <span className="animate-bounce">💖</span>
              <span className="animate-bounce" style={{animationDelay: '0.2s'}}>💝</span>
              <span className="animate-bounce" style={{animationDelay: '0.4s'}}>💗</span>
              <span className="animate-bounce" style={{animationDelay: '0.6s'}}>💓</span>
              <span className="animate-bounce" style={{animationDelay: '0.8s'}}>💕</span>
            </div>

            <div className="text-center">
              <button
                onClick={() => setCurrentPage('intro')}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
              >
                Start Over 🔄
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// Add the styles at the end
const styles = `
  @keyframes float-up {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(-120vh) rotate(360deg);
      opacity: 0;
    }
  }

  @keyframes bounce-in {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(5deg);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-float-up {
    animation: float-up linear forwards;
  }

  .animate-bounce-in {
    animation: bounce-in 0.6s ease-out;
  }

  .animate-spin-slow {
    animation: spin-slow 3s linear infinite;
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}