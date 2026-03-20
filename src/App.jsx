import { useState, useEffect } from 'react'
import './Portfolio.css'

function App() {
  const [sparkles, setSparkles] = useState([])
  const [darkMode, setDarkMode] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [trailPos, setTrailPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Generate sparkles on component mount
    const newSparkles = []
    for (let i = 0; i < 60; i++) {
      newSparkles.push({
        id: i,
        top: Math.random() * window.innerHeight + 'px',
        left: Math.random() * window.innerWidth + 'px',
        animationDuration: 2 + Math.random() * 3 + 's',
        size: 2 + Math.random() * 6 + 'px'
      })
    }
    // eslint-disable-next-line
    setSparkles(newSparkles)

    let currentTarget = { x: 0, y: 0 }
    let currentTrail = { x: 0, y: 0 }

    const handleGlobalMouseMove = (e) => {
      currentTarget = { x: e.clientX, y: e.clientY }
      setMousePos(currentTarget)
    }
    window.addEventListener('mousemove', handleGlobalMouseMove)

    // Animation loop for smooth trailing
    let animationFrameId;
    const animateTrail = () => {
      // Linear interpolation (Lerp) for smooth following
      const ease = 0.15; // Adjustment factor for "speed" of catchup
      currentTrail.x += (currentTarget.x - currentTrail.x) * ease
      currentTrail.y += (currentTarget.y - currentTrail.y) * ease
      
      setTrailPos({ x: currentTrail.x, y: currentTrail.y })
      animationFrameId = requestAnimationFrame(animateTrail)
    }
    animateTrail()

    // User Preferred Scroll Reveal implementation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                entry.target.classList.remove('opacity-0');
                
                // Add animation to child elements as well
                const childElements = entry.target.querySelectorAll('.animate-on-scroll');
                childElements.forEach(el => {
                    const delay = el.getAttribute('data-animation-delay') || 0;
                    setTimeout(() => {
                        el.classList.add('animate-fadeInUp');
                        el.classList.remove('opacity-0');
                    }, delay);
                });
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('#about, #skills, #projects, #reflection');
    sections.forEach(section => {
        section.classList.add('opacity-0', 'transition-opacity', 'duration-700');
        observer.observe(section);
    });

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        element.classList.add('opacity-0', 'transition-opacity', 'duration-700');
    });

    return () => {
      observer.disconnect()
      window.removeEventListener('mousemove', handleGlobalMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const handleTilt = (e, element) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10
    
    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
  }

  const resetTilt = (element) => {
    element.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
  }

  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className={`App relative transition-colors duration-500 ${darkMode ? 'dark' : ''}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full bg-pink-500 bg-opacity-80 backdrop-blur-md z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-8 py-4 nav-container flex justify-between items-center">
          <div className="text-white font-bold text-2xl glitter-hover">Mica's Portfolio 💖</div>
          <ul className="flex space-x-8 text-white font-semibold items-center">
            <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About Me</a></li>
            <li><a href="#skills" onClick={(e) => scrollToSection(e, 'skills')}>Skills</a></li>
            <li><a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>Projects</a></li>
            <li><a href="#reflection" onClick={(e) => scrollToSection(e, 'reflection')}>Reflection</a></li>
            <li>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-xl leading-none"
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center mt-32 glitter-hover relative z-10">
        <h1 className="text-pink-600 text-5xl md:text-6xl font-bold">Mica's Portfolio 💖</h1>
        <p className="mt-4 text-pink-600 text-2xl md:text-3xl font-bold white-outline sub-header">
          Information Technology Student & Aspiring Web Developer
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-8 py-12 space-y-20">

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-2 gap-12 items-center card-hover">
          <div>
            <h2 className="text-pink-500 mb-6 font-bold animate-on-scroll" data-animation-delay="200">About Me</h2>
            <p className="animate-on-scroll" data-animation-delay="400">
              Hi! I'm <strong>Mica</strong>, an IT student passionate about creating <span
                className="text-pink-600 font-bold">user-friendly digital solutions</span>.
              I enjoy turning ideas into <span className="text-yellow-500 font-bold">functional web
                applications</span> and designing interfaces that are <span
                className="text-blue-500 font-bold">beautiful and easy to use</span>.
              I'm also involved in leadership and community projects that sharpen teamwork and problem-solving
              skills.
            </p>
            <div className="mt-6 animate-on-scroll" data-animation-delay="600">
              <h3 className="text-pink-500 mb-4 font-normal">Interests & Goals</h3>
              <p><strong>Biggest Accomplishment:</strong> Leading multiple projects including Mayor of PADC,
                building <em>CitiRescue</em> & <em>BangkaOne</em>.</p>
              <ul className="list-disc ml-6 text-blue-500 mt-2 space-y-2">
                <li>Web Development (Frontend & Backend)</li>
                <li>UI/UX Design</li>
                <li>Database-driven systems</li>
                <li>AI-assisted applications</li>
              </ul>
            </div>
          </div>
          <div className="flex justify-center">
            <img 
              src={darkMode ? "/images/nightmode.jpg" : "/images/pfp.jpg"} 
              alt="Mica's Profile Picture" 
              className="profile-pic glitter-hover" 
            />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="card-hover">
          <h2 className="text-pink-500 mb-6 font-bold animate-on-scroll" data-animation-delay="200">Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="animate-on-scroll" data-animation-delay="400">
              <h3 className="text-blue-500 mb-4 font-normal">Programming Languages</h3>
              <div className="mb-4 animate-on-scroll" data-animation-delay="500">
                <div className="flex justify-between mb-1"><span>HTML5</span><span
                  className="font-semibold">99.9%</span></div>
                <div className="w-full bg-pink-100 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div className="bg-pink-500 h-6 rounded-full transition-all duration-1000 liquid-progress" style={{ width: '99.9%' }}>
                  </div>
                </div>
              </div>
              <div className="mb-4 animate-on-scroll" data-animation-delay="600">
                <div className="flex justify-between mb-1"><span>CSS3</span><span className="font-semibold">95%</span>
                </div>
                <div className="w-full bg-pink-100 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div className="bg-pink-400 h-6 rounded-full transition-all duration-1000 liquid-progress" style={{ width: '95%' }}>
                  </div>
                </div>
              </div>
              <div className="mb-4 animate-on-scroll" data-animation-delay="700">
                <div className="flex justify-between mb-1"><span>JavaScript</span><span
                  className="font-semibold">50%</span></div>
                <div className="w-full bg-pink-100 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div className="bg-yellow-400 h-6 rounded-full transition-all duration-1000 liquid-progress" style={{ width: '50%' }}>
                  </div>
                </div>
              </div>
              <div className="mb-4 animate-on-scroll" data-animation-delay="800">
                <div className="flex justify-between mb-1"><span>PHP</span><span className="font-semibold">80%</span>
                </div>
                <div className="w-full bg-pink-100 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div className="bg-purple-500 h-6 rounded-full transition-all duration-1000 liquid-progress" style={{ width: '80%' }}>
                  </div>
                </div>
              </div>
              <div className="mb-4 animate-on-scroll" data-animation-delay="900">
                <div className="flex justify-between mb-1"><span>SQL</span><span className="font-semibold">80%</span>
                </div>
                <div className="w-full bg-pink-100 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div className="bg-blue-400 h-6 rounded-full transition-all duration-1000 liquid-progress" style={{ width: '80%' }}>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl transition-colors duration-300">
              <h3 className="text-blue-500 mb-4 font-normal">Tools & Frameworks</h3>
              <div className="flex flex-wrap gap-3">
                {['Bootstrap', 'Tailwind CSS', 'MySQL', 'Git & GitHub', 'VS Code', 'XAMPP', 'React.js'].map((skill, index) => (
                  <span 
                    key={skill}
                    data-animation-delay={index * 100}
                    style={{ 
                      backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                      color: darkMode ? '#f9a8d4' : '#ec4899',
                      borderColor: darkMode ? '#374151' : '#ffffff'
                    }}
                    className="animate-on-scroll px-12 py-5 rounded-full font-bold border-2 hover:scale-110 hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] transition-all cursor-default shadow-md whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="card-hover">
          <h2 className="text-pink-500 mb-6 font-bold animate-on-scroll" data-animation-delay="200">Projects</h2>
          <div className="space-y-4">
            <div 
              className="project-card animate-on-scroll transition-transform duration-200 ease-out" 
              data-animation-delay="400"
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
            >
              <h3 className="text-blue-500 mb-2 font-bold">CitiRescue</h3>
              <p><strong>Description:</strong> A community-focused project providing real-time assistance and
                emergency response services.</p>
              <p><strong>Achievement:</strong> Ranked 2nd overall in the BSIT 3rd Year student AY 2025-2026 1st
                Semester</p>
              <p><strong>Role:</strong> Designer & Developer</p>
              <p><strong>Technologies:</strong> HTML, CSS, PHP, MySQL, Bootstrap</p>
            </div>
            <div 
              className="project-card animate-on-scroll transition-transform duration-200 ease-out" 
              data-animation-delay="600"
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
            >
              <h3 className="text-blue-500 mb-2 font-bold">BangkaOne</h3>
              <p><strong>Description:</strong> System for boating communities to manage records and communication.
              </p>
              <p><strong>Role:</strong> Frontend & Backend Dev</p>
              <p><strong>Technologies:</strong> HTML, CSS, PHP, MySQL</p>
            </div>
          </div>
        </section>

        {/* Reflection Section */}
        <section id="reflection" className="card-hover">
          <h2 className="text-pink-500 mb-6 font-bold">Reflection</h2>
          <div className="space-y-4">
            <p><strong>What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?</strong> <br />I learned the overall structure of full-stack development, including the roles of frontend, backend, database, and API, and how they work together as one system . In React, I learned how to build applications using components and JSX, and how Single Page Applications (SPA) work. I also learned to use React with Vite and Tailwind CSS for efficient development. Additionally, I understood key concepts such as props and state, hooks like useEffect, and techniques like conditional rendering. I also gained knowledge on routing using BrowserRouter, Routes, Route, Link, and Outlet, as well as integrating APIs using Axios.</p><br />
            <p><strong>What are the concepts that you still want to learn further?</strong> <br />I want to further deepen my knowledge in React and explore more advanced concepts, as well as learn backend frameworks to better understand full-stack integration. I am also interested in AI integration and how it can be applied to web applications. In the future, I aim to build community-focused systems and smart web applications that solve real-world problems.</p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer 
        className="text-center py-12 font-bold opacity-100 visible relative z-10"
        style={{ 
          color: darkMode ? '#ec4899' : '#ffffff',
          textShadow: darkMode ? 'none' : '0 1px 3px rgba(0,0,0,0.3)' 
        }}
      >
        © 2026 Mica Aaliyah D. Quines BSIT 3-A • Student Web Portfolio
      </footer>

      {/* Background Energy Orbs for Dark Mode */}
      {darkMode && (
        <>
          <div className="energy-orb w-[600px] h-[600px] bg-pink-500/40 top-[-10%] left-[-10%]" style={{ animationName: 'drift', animationDuration: '10s' }} />
          <div className="energy-orb w-[500px] h-[500px] bg-blue-500/40 top-[40%] right-[-10%]" style={{ animationName: 'drift-alt', animationDuration: '15s' }} />
          <div className="energy-orb w-[700px] h-[700px] bg-purple-500/40 bottom-[-10%] left-[20%]" style={{ animationName: 'drift', animationDuration: '13s', animationDelay: '-5s' }} />
        </>
      )}

      {/* Cursor Glow */}
      <div 
        className="cursor-glow"
        style={{ 
          left: trailPos.x - 20, 
          top: trailPos.y - 20,
        }}
      />

      {/* Sparkles */}
      <div id="sparkles">
        {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="sparkle"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                animationDuration: sparkle.animationDuration,
                width: sparkle.size,
                height: sparkle.size
              }}
            />
        ))}
      </div>
    </div>
  )
}

export default App
