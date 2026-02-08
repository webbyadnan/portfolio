'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, MapPin, Code2, Cloud, Database } from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 text-white">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-gray-950/80 backdrop-blur-lg border-b border-white/10' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-2 group">
              <span className="text-purple-400 text-2xl font-bold group-hover:text-purple-300 transition-colors">&lt;</span>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">AK</span>
              <span className="text-purple-400 text-2xl font-bold group-hover:text-purple-300 transition-colors">/&gt;</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#work" className="text-gray-300 hover:text-white transition-colors">Work</a>
              <a href="#skills" className="text-gray-300 hover:text-white transition-colors">Skills</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
              <a href="#contact" className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all hover:shadow-lg hover:shadow-purple-500/30 font-medium">
                Contact
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-white rounded transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`w-full h-0.5 bg-white rounded transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-0.5 bg-white rounded transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-950/95 backdrop-blur-lg border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              <a href="#work" className="block text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Work</a>
              <a href="#skills" className="block text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Skills</a>
              <a href="#about" className="block text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" className="block text-center px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all font-medium" onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-emerald-300 text-sm font-medium">Available for hire</span>
          </div>

          {/* Two Column Layout: Heading/Subtitle Left, Code Block Right */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
            {/* Left Column */}
            <div>
              {/* Heading - Responsive Size */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight animate-fade-in-up">
                Building the Next Gen <br />
                <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                  of web.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-up delay-100">
                Full Stack Developer specializing in high-end startup ecosystems.<br />
                Merging cinematic design with cloud-native engineering.
              </p>
            </div>

            {/* Right Column - Code Block */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 animate-fade-in-up delay-200">
              <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-white/10 bg-gray-900/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm text-gray-400 font-mono">buildProduct.js</span>
              </div>
              <pre className="p-4 md:p-6 overflow-x-auto">
                <code className="text-xs sm:text-sm md:text-base font-mono">
                  <span className="text-purple-400">async function</span> <span className="text-blue-300">buildDigitalProduct</span><span className="text-white">() {'{'}</span>
                  {'\n  '}<span className="text-purple-400">const</span> <span className="text-blue-300">idea</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-blue-300">brainstorm</span><span className="text-white">();</span>
                  {'\n  '}<span className="text-purple-400">const</span> <span className="text-blue-300">design</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-blue-300">craft</span><span className="text-white">(</span><span className="text-blue-300">idea</span><span className="text-white">);</span>
                  {'\n  '}<span className="text-purple-400">const</span> <span className="text-blue-300">code</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-blue-300">develop</span><span className="text-white">(</span><span className="text-blue-300">design</span><span className="text-white">);</span>
                  {'\n  '}
                  {'\n  '}<span className="text-purple-400">return</span> <span className="text-white">{'{'}</span>
                  {'\n    '}<span className="text-emerald-300">innovation</span><span className="text-white">:</span> <span className="text-orange-300">"✓"</span><span className="text-white">,</span>
                  {'\n    '}<span className="text-emerald-300">performance</span><span className="text-white">:</span> <span className="text-orange-300">"blazing-fast"</span><span className="text-white">,</span>
                  {'\n    '}<span className="text-emerald-300">impact</span><span className="text-white">:</span> <span className="text-orange-300">"game-changing"</span>
                  {'\n  '}<span className="text-white">{'}'}</span><span className="text-white">;</span>
                  {'\n'}<span className="text-white">{'}'}</span>
                </code>
              </pre>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="animate-fade-in-up delay-300">
            <p className="text-sm text-gray-400 mb-4 uppercase tracking-wider">Engineered With</p>
            <div className="flex flex-wrap gap-4">
              {['⚛️ React', '🟢 Node.js', '☁️ AWS', '🐳 Docker', '🐘 PostgreSQL'].map((tech, i) => (
                <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm hover:bg-white/10 hover:border-purple-500/30 transition-all cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Download CV Button */}
          <div className="mt-8 animate-fade-in-up delay-300">
            <a
              href="/mycv/Adnan_Khan_CV.pdf"
              download="Adnan_Khan_CV.pdf"
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all hover:shadow-lg hover:shadow-purple-500/30 font-medium group"
            >
              <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-sm text-gray-400">Scroll to explore</span>
            <div className="text-2xl">↓</div>
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section id="work" className="relative py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Work</h2>
              <p className="text-xl text-gray-400">Highlighting high-performance engineering and intuitive interface design.</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group">
              Explore Archive
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <article className="group bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center">
                <Database className="w-20 h-20 text-purple-300 opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">Enterprise Analytics</h3>
                <p className="text-gray-400 mb-6">
                  Real-time data visualization platform for monitoring multi-cloud infrastructure metrics and costs with sub-second latency.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'D3.js', 'WebSockets', 'AWS'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs text-purple-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                    Preview
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                    <Code2 className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>
            </article>

            {/* Project 2 */}
            <article className="group bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="aspect-video bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                <Cloud className="w-20 h-20 text-indigo-300 opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">NeoCommerce Engine</h3>
                <p className="text-gray-400 mb-6">
                  A high-performance headless commerce engine with lightning fast search and dynamic filtering built for scale.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Next.js', 'GraphQL', 'Redis', 'Kubernetes'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs text-indigo-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                    Preview
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                    <Code2 className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Technical Expertise Section */}
      <section id="skills" className="relative py-20 px-6 lg:px-8 bg-gray-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Expertise</h2>
            <p className="text-xl text-gray-400">The tools I use to build robust, modern digital products.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6">
                <Code2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Frontend</h3>
              <ul className="space-y-3">
                {['React & Next.js', 'Tailwind CSS', 'Framer Motion', 'Zustand / Redux'].map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className="text-purple-400">✓</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Database className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Backend</h3>
              <ul className="space-y-3">
                {['Node.js / Express', 'Go (Golang)', 'PostgreSQL & Prisma', 'Redis & Caching'].map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className="text-indigo-400">✓</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Infrastructure */}
            <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Cloud className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Infrastructure</h3>
              <ul className="space-y-3">
                {['AWS (Serverless)', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Vercel Architecture'].map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className="text-violet-400">✓</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let's build something <br />
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">extraordinary.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            I'm currently looking for new opportunities and interesting projects to collaborate on.<br />
            My inbox is always open.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Inquiries</p>
              <a href="mailto:adnan.khan114@yahoo.com" className="text-xl font-medium text-purple-400 hover:text-purple-300 transition-colors flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                adnan.khan114@yahoo.com
              </a>
            </div>
            <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Phone</p>
              <a href="tel:+923440787723" className="text-xl font-medium text-purple-400 hover:text-purple-300 transition-colors flex items-center justify-center gap-2">
                <span className="text-2xl">📱</span>
                +92-344-0787723
              </a>
            </div>
          </div>

          <div className="bg-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-12">
            <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Location</p>
            <p className="text-xl font-medium flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5 text-purple-400" />
              Mingora, Pakistan
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:adnan.khan114@yahoo.com" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-500 hover:to-indigo-500 transition-all hover:shadow-lg hover:shadow-purple-500/30 font-medium text-lg group">
              Get In Touch
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a
              href="/mycv/Adnan_Khan_CV.pdf"
              download="Adnan_Khan_CV.pdf"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all hover:shadow-lg font-medium text-lg group"
            >
              <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="relative py-12 px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400">© 2026 Adnan Khan. Crafted with ❤️ and lots of ☕</p>
          <div className="flex items-center gap-6">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
