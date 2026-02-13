import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Star, Sparkles, Zap, Award, Phone, Mail, Linkedin } from 'lucide-react';

export default function TalentifyWebsite() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: Sparkles,
      title: "Event Staffing",
      description: "Elite event professionals who craft unforgettable experiences. From intimate VIP gatherings to large-scale premium productions.",
    },
    {
      icon: Zap,
      title: "Bemanning",
      description: "Bespoke staffing solutions tailored to perfection. Premium talent, precisely placed, perfectly timed.",
    },
    {
      icon: Award,
      title: "Samarbeten",
      description: "Strategic partnerships rooted in excellence and innovation. Together we create legendary experiences.",
    }
  ];

  const clients = [
    { name: "Radisson Blu", row: 0, col: 0 },
    { name: "Svenska Vakt", row: 0, col: 1 },
    { name: "Eight", row: 0, col: 2 },
    { name: "Wintum Festival", row: 0, col: 3 },
    { name: "Port du Soleil", row: 0, col: 4 },
    { name: "Hotel Pigalle", row: 1, col: 0 },
    { name: "All Things Live", row: 1, col: 1 },
    { name: "A Day at the Park", row: 1, col: 2 },
    { name: "Excet", row: 1, col: 3 },
    { name: "All Backstage", row: 1, col: 4 },
    { name: "One of Us", row: 2, col: 0 },
    { name: "Cheri-lee", row: 2, col: 1 },
    { name: "Sanaduri", row: 2, col: 2 },
    { name: "Shuffle Group", row: 2, col: 3 },
    { name: "Retro Spel Massan", row: 2, col: 4 },
    { name: "Bellora", row: 3, col: 0 },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-xl border-b border-amber-500/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-black font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Talentify</span>
            </div>

            <div className="hidden md:flex items-center space-x-10">
              {['Hem', 'Tjänster', 'Om Oss', 'Kontakt'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-sm font-medium text-gray-400 hover:text-amber-400 transition-colors tracking-wide"
                >
                  {item}
                </a>
              ))}
              <button className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-sm font-bold rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all">
                Get Started
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-amber-500/20">
            <div className="px-6 py-6 space-y-4">
              {['Hem', 'Tjänster', 'Om Oss', 'Kontakt'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block text-sm font-medium text-gray-400 hover:text-amber-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/50 to-black"></div>
        
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,191,36,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        {/* Ambient glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto w-full pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm mb-6">
              <Star size={14} className="text-amber-400" fill="currentColor" />
              <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase">
                Premium Event Staffing
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-[0.95] tracking-tighter">
              <span className="block text-white">Your event,</span>
              <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                elevated
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl font-light leading-relaxed">
              Where exceptional talent meets unforgettable experiences. We deliver premium staffing solutions that transform events into legendary moments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold rounded-lg hover:shadow-xl hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-2">
                Book Consultation
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-gray-800 text-white font-semibold rounded-lg hover:border-amber-500/50 hover:bg-amber-500/5 transition-all backdrop-blur-sm">
                View Portfolio
              </button>
            </div>
          </div>

          {/* Luxury Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-32 pt-16 border-t border-gray-800">
            {[
              { number: "500+", label: "Premium Events" },
              { number: "15", label: "Years Excellence" },
              { number: "100+", label: "Elite Clients" },
              { number: "24/7", label: "VIP Support" }
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-500 font-medium tracking-wider uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="tjänster" className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-3xl mb-20">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-4 block">
              Premium Services
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              <span className="text-white">Excellence in</span>
              <br />
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">every detail</span>
            </h2>
            <p className="text-xl text-gray-400 font-light">
              From intimate VIP experiences to large-scale premium productions — we deliver perfection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={service.title}
                className="group relative"
              >
                {/* Card glow on hover */}
                <div className="absolute -inset-px bg-gradient-to-b from-amber-500/50 to-purple-500/50 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"></div>
                
                <div className="relative p-10 bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl group-hover:border-amber-500/30 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-amber-500/20">
                    <service.icon className="text-black" size={24} strokeWidth={2.5} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-white">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Decorative line */}
                  <div className="mt-8 pt-6 border-t border-gray-800 group-hover:border-amber-500/30 transition-colors">
                    <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase">Premium Service</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="om-oss" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black"></div>
        
        {/* Ambient lighting */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-6 block">
                About Talentify
              </span>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">
                <span className="text-white">Gothenburg's</span>
                <br />
                <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                  premier partner
                </span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-6 font-light">
                We've been crafting exceptional experiences in Gothenburg for over a decade. Our reputation is built on trust, excellence, and an unwavering commitment to perfection.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mb-10 font-light">
                Every event is an opportunity to create something extraordinary. We combine deep industry expertise with innovative thinking to deliver results that exceed expectations.
              </p>
              
              <div className="flex items-center gap-16 pt-8 border-t border-gray-800">
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-sm text-gray-500 font-medium">4.9/5 elite rating</div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Premium card */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group">
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-500 to-purple-600 rounded-2xl blur opacity-75"></div>
                <div className="relative h-full bg-gradient-to-br from-gray-900 via-purple-900/20 to-black rounded-2xl border border-gray-800 flex items-center justify-center">
                  <div className="text-[12rem] font-black bg-gradient-to-br from-amber-200/20 to-purple-200/20 bg-clip-text text-transparent select-none">
                    T
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-black border border-amber-500/50 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Award className="text-black" size={28} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">15+</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Years Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-4 block">
              Trusted Globally
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-white">Partnered with</span>{' '}
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                industry icons
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {clients.map((client) => {
              const logoWidth = 935 / 5; // Total width divided by 5 columns
              const logoHeight = 655 / 4; // Total height divided by 4 rows
              const xPos = -(client.col * logoWidth);
              const yPos = -(client.row * logoHeight);

              return (
                <div
                  key={client.name}
                  className="group relative aspect-[187/164] bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-all"
                >
                  {/* Logo background with proper cropping */}
                  <div 
                    className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity"
                    style={{
                      backgroundImage: 'url(/clients/logos.png)',
                      backgroundSize: `${935 * 100 / logoWidth}% ${655 * 100 / logoHeight}%`,
                      backgroundPosition: `${(client.col * 100) / 4}% ${(client.row * 100) / 3}%`,
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                  
                  {/* Overlay for better contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontakt" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-black to-black"></div>
        
        {/* Premium ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-amber-500/20 via-purple-600/20 to-amber-500/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm mb-8">
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase">
              Let's Create Magic
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-[1.1]">
            <span className="block text-white mb-2">Ready to make your</span>
            <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              event legendary?
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-14 max-w-3xl mx-auto font-light leading-relaxed">
            Let's collaborate to create an unforgettable experience. Premium talent, flawless execution, extraordinary results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button className="group px-10 py-5 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-3 text-lg">
              Book VIP Consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 border border-gray-700 text-white font-semibold rounded-lg hover:border-amber-500/50 hover:bg-amber-500/5 transition-all backdrop-blur-sm text-lg">
              Career Opportunities
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center pt-16 border-t border-gray-800">
            <a href="tel:+46739970001" className="group flex items-center gap-4 hover:opacity-100 opacity-70 transition-opacity">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 flex items-center justify-center group-hover:border-amber-500/50 transition-colors">
                <Phone size={18} className="text-gray-400 group-hover:text-amber-400 transition-colors" />
              </div>
              <span className="text-gray-400 font-medium group-hover:text-white transition-colors">+46 (0)739 97 00 01</span>
            </a>
            <a href="mailto:info@talentifygroup.com" className="group flex items-center gap-4 hover:opacity-100 opacity-70 transition-opacity">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 flex items-center justify-center group-hover:border-amber-500/50 transition-colors">
                <Mail size={18} className="text-gray-400 group-hover:text-amber-400 transition-colors" />
              </div>
              <span className="text-gray-400 font-medium group-hover:text-white transition-colors">info@talentifygroup.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-16 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-black font-bold text-lg">T</span>
              </div>
              <div>
                <div className="font-bold text-white tracking-tight">Talentify AB</div>
                <div className="text-xs text-gray-600 font-medium">559433-6173</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://www.linkedin.com/company/talentify-group-ab/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-amber-500/50 hover:bg-amber-500/5 transition-all"
              >
                <Linkedin size={18} className="text-gray-400" />
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-900 text-center text-xs text-gray-600 font-medium">
            © 2026 Talentify Group AB. Crafted with excellence in Göteborg.
          </div>
        </div>
      </footer>
    </div>
  );
}
