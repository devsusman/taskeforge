import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Zap, Shield, Users, BarChart3,
  MessageSquare, Bell, CheckCircle2, Layers,
  TrendingUp, Clock, AlertTriangle, ChevronRight,
  Moon, Sun
} from 'lucide-react';
import './landing.css';

const useInView = (options = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleLandingTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const [heroRef, heroInView] = useInView();
  const [problemRef, problemInView] = useInView();
  const [solutionRef, solutionInView] = useInView();
  const [featuresRef, featuresInView] = useInView();
  const [audienceRef, audienceInView] = useInView();
  const [processRef, processInView] = useInView();
  const [benefitsRef, benefitsInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className={`landing-page ${loaded ? 'loaded' : ''}`}>
      <div className="cinematic-loader">
        <div className="loader-rings">
          <div className="neon-ring ring-1" />
          <div className="neon-ring ring-2" />
          <div className="neon-ring ring-3" />
          <div className="neon-ring ring-4" />
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`orbit-particle op-${i}`} />
          ))}
        </div>
        <div className="loader-brand">
          <div className="loader-logo">TF</div>
          <div className="loader-name">
            {'TaskForge'.split('').map((char, i) => (
              <span key={i} style={{ animationDelay: `${0.8 + i * 0.08}s` }}>{char}</span>
            ))}
          </div>
          <div className="loader-tagline">Forging the future of work</div>
        </div>
        <div className="loader-beam" />
      </div>

      <nav className="landing-nav">
        <div className="nav-brand">
          <div className="nav-logo">TF</div>
          <span className="nav-title">TaskForge</span>
        </div>
        <div className="nav-links">
          <a href="/contact" className="nav-link">Contact</a>
          <a href="#problem" className="nav-link">Problem</a>
          <a href="#solution" className="nav-link">Solution</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#process" className="nav-link">Process</a>
          <button 
            onClick={toggleLandingTheme}
            className="nav-theme-toggle"
            title={isDark ? 'Switch to light' : 'Switch to dark'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button className="nav-btn" onClick={() => navigate('/login')}>
            Sign In
          </button>
        </div>
      </nav>

      <section 
        className="hero-section"
        ref={heroRef}
        style={{
          transform: `perspective(1500px) rotateX(${mousePos.y * 0.02}deg) rotateY(${mousePos.x * 0.02}deg)`
        }}
      >
        <div className="hero-canvas">
          <div className="hero-orbits">
            <div className="orbit-ring ring-a">
              <div className="orbit-dot" />
              <div className="orbit-dot" />
              <div className="orbit-dot" />
            </div>
            <div className="orbit-ring ring-b">
              <div className="orbit-dot" />
              <div className="orbit-dot" />
            </div>
            <div className="orbit-ring ring-c">
              <div className="orbit-dot" />
              <div className="orbit-dot" />
            </div>
          </div>
          <div className="hero-grid-lines" />
          <div className="hero-vignette" />
          <div className="neon-orb orb-1" />
          <div className="neon-orb orb-2" />
          <div className="neon-orb orb-3" />
        </div>

        <div className={`hero-content ${heroInView ? 'in-view' : ''}`}>
          <div className="hero-badge">
            <Zap className="badge-icon" />
            <span>The Future of Project Management</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line line-1">Forge Your</span>
            <span className="title-line line-2">
              <span className="title-gradient">Projects Into</span>
            </span>
            <span className="title-line line-3">Reality</span>
          </h1>

          <p className="hero-subtitle">
            TaskForge is not just another project tool. It is a command center where
            administrators, managers, and teams unite to build extraordinary things.
          </p>

          <div className="hero-cta-group">
            <button className="hero-btn-primary" onClick={() => navigate('/contact')}>
              <span className="btn-glow" />
              <span className="btn-text">Start Building Free</span>
              <ArrowRight className="btn-icon" />
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/login')}>
              Explore Dashboard
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num" data-val="3">3</span>
              <span className="stat-label">Powerful Portals</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num" data-val="∞">∞</span>
              <span className="stat-label">Possibilities</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num" data-val="0">0</span>
              <span className="stat-label">Chaos</span>
            </div>
          </div>
        </div>

        <div className="hero-3d-cards">
          <div className="float-card card-1" style={{
            transform: `translateZ(80px) rotateY(${mousePos.x * 0.4}deg) rotateX(${-mousePos.y * 0.4}deg)`
          }}>
            <div className="fc-glow" />
            <div className="fc-header">
              <CheckCircle2 className="fc-icon" />
              <span>Completed</span>
            </div>
            <div className="fc-title">Website Redesign</div>
            <div className="fc-bar"><div className="fc-progress" /></div>
          </div>

          <div className="float-card card-2" style={{
            transform: `translateZ(50px) rotateY(${mousePos.x * 0.25}deg) rotateX(${-mousePos.y * 0.25}deg)`
          }}>
            <div className="fc-glow" />
            <div className="fc-avatars">
              <div className="fc-avatar">JD</div>
              <div className="fc-avatar">AS</div>
              <div className="fc-avatar">MK</div>
            </div>
            <div className="fc-title-sm">Team Collaboration</div>
          </div>

          <div className="float-card card-3" style={{
            transform: `translateZ(100px) rotateY(${mousePos.x * 0.5}deg) rotateX(${-mousePos.y * 0.5}deg)`
          }}>
            <div className="fc-glow" />
            <Bell className="fc-bell" />
            <div className="fc-text">3 New Updates</div>
            <div className="fc-sub">Just now</div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      <section id="problem" className="problem-section" ref={problemRef}>
        <div className="section-bg">
          <div className="bg-orb orb-left" />
          <div className="bg-orb orb-right" />
        </div>

        <div className={`section-inner ${problemInView ? 'in-view' : ''}`}>
          <div className="section-header">
            <div className="header-line" />
            <AlertTriangle className="header-icon" />
            <span className="header-label">THE CHAOS</span>
            <div className="header-line" />
          </div>

          <h2 className="section-title">
            The World Before <span className="text-gradient-amber">TaskForge</span>
          </h2>

          <div className="problem-grid">
            {[
              { icon: Clock, title: 'Missed Deadlines', desc: "Projects slip through cracks. Nobody knows what is due when. Panic sets in at the 11th hour.", color: 'amber' },
              { icon: MessageSquare, title: 'Communication Gaps', desc: 'Conversations scattered across emails, chats, and sticky notes. Context is lost forever.', color: 'rose' },
              { icon: Layers, title: 'Role Confusion', desc: "Admins cannot control. Managers cannot manage. Members do not know what to do next.", color: 'purple' },
              { icon: BarChart3, title: 'Zero Visibility', desc: 'No one sees the big picture. Progress is a mystery. Reports are fiction.', color: 'cyan' }
            ].map((item, i) => (
              <div key={i} className={`problem-card pc-${i}`}>
                <div className={`pc-icon ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="pc-shine" />
              </div>
            ))}
          </div>

          <div className="problem-statement">
            <div className="ps-glow" />
            <p>Sound familiar? <span className="ps-highlight">87% of teams</span> struggle with at least three of these problems daily.</p>
          </div>
        </div>
      </section>

      <section id="solution" className="solution-section" ref={solutionRef}>
        <div className="section-bg">
          <div className="solution-aurora" />
        </div>

        <div className={`section-inner ${solutionInView ? 'in-view' : ''}`}>
          <div className="section-header">
            <div className="header-line" />
            <Zap className="header-icon" />
            <span className="header-label">THE SOLUTION</span>
            <div className="header-line" />
          </div>

          <h2 className="section-title solution-title">
            One Platform.<br />
            <span className="text-gradient-purple">Three Portals.</span><br />
            Infinite Clarity.
          </h2>

          <p className="section-desc">
            TaskForge is not built like the others. We built something entirely new — 
            a forge where every role has exactly the power they need.
          </p>

          <div className="portals-showcase">
            {[
              { icon: Shield, title: 'Administrator', desc: 'God-mode oversight. Create users, assign managers, monitor every project from a single command dashboard.', features: ['User Management', 'Project Control', 'Analytics'], color: 'purple', delay: 0 },
              { icon: Users, title: 'Project Manager', desc: 'The architect of execution. Build teams, forge tasks, set priorities, and watch progress unfold in real-time.', features: ['Task Assignment', 'Team Building', 'Progress Tracking'], color: 'blue', delay: 150 },
              { icon: CheckCircle2, title: 'Team Member', desc: "Clarity in action. See your tasks, update status, discuss details, and never wonder what is next.", features: ['Task Focus', 'Status Updates', 'Discussions'], color: 'emerald', delay: 300 }
            ].map((portal, i) => (
              <div key={i} className={`portal-card portal-${portal.color}`} style={{ transitionDelay: `${portal.delay}ms` }}>
                <div className="portal-border" />
                <div className="portal-glow" />
                <portal.icon className={`portal-icon ${portal.color}`} />
                <h3>{portal.title}</h3>
                <p>{portal.desc}</p>
                <div className="portal-features">
                  {portal.features.map((f, j) => (
                    <span key={j} className={portal.color}>{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="features-section" ref={featuresRef}>
        <div className={`section-inner ${featuresInView ? 'in-view' : ''}`}>
          <div className="section-header">
            <div className="header-line" />
            <Layers className="header-icon" />
            <span className="header-label">CAPABILITIES</span>
            <div className="header-line" />
          </div>

          <h2 className="section-title">
            Everything You Need to <span className="text-gradient-blue">Build Better</span>
          </h2>

          <div className="features-grid">
            <div className="feature-card fc-large">
              <div className="fc-visual">
                <div className="fc-chart">
                  <div className="fc-bar" style={{ height: '45%' }} />
                  <div className="fc-bar" style={{ height: '75%' }} />
                  <div className="fc-bar" style={{ height: '55%' }} />
                  <div className="fc-bar" style={{ height: '90%' }} />
                </div>
              </div>
              <h3>Real-Time Progress</h3>
              <p>Watch projects come alive with live progress bars and completion analytics.</p>
            </div>

            <div className="feature-card">
              <TrendingUp className="fc-icon blue" />
              <h3>Smart Workflows</h3>
              <p>To Do &rarr; In Progress &rarr; Review &rarr; Completed. A battle-tested flow.</p>
            </div>

            <div className="feature-card">
              <Bell className="fc-icon amber" />
              <h3>Smart Notifications</h3>
              <p>Get notified when tasks are assigned or deadlines approach.</p>
            </div>

            <div className="feature-card">
              <MessageSquare className="fc-icon purple" />
              <h3>Task Discussions</h3>
              <p>Every task has its own conversation thread. No lost context.</p>
            </div>

            <div className="feature-card fc-wide">
              <div className="fc-wide-inner">
                <div>
                  <Shield className="fc-icon emerald" />
                  <h3>Role-Based Security</h3>
                  <p>Admins control everything. Managers control their projects. Members control their tasks.</p>
                </div>
                <div className="fc-rings">
                  <div className="security-ring" />
                  <div className="security-ring" />
                  <div className="security-ring" />
                </div>
              </div>
            </div>

            <div className="feature-card">
              <BarChart3 className="fc-icon rose" />
              <h3>Rich Dashboards</h3>
              <p>Each portal has a tailored dashboard showing what matters.</p>
            </div>

            <div className="feature-card">
              <Layers className="fc-icon cyan" />
              <h3>Project Workspaces</h3>
              <p>Every project is a self-contained universe with tasks and members.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="audience-section" ref={audienceRef}>
        <div className={`section-inner ${audienceInView ? 'in-view' : ''}`}>
          <div className="section-header">
            <div className="header-line" />
            <Users className="header-icon" />
            <span className="header-label">BUILT FOR</span>
            <div className="header-line" />
          </div>

          <h2 className="section-title">
            Who Is <span className="text-gradient-pink">TaskForge</span> For?
          </h2>

          <div className="audience-grid">
            {[
              { icon: Zap, title: 'Startups', desc: 'Move fast without breaking things.', color: 'amber' },
              { icon: Layers, title: 'Agencies', desc: 'Manage multiple client projects.', color: 'blue' },
              { icon: Shield, title: 'Enterprise', desc: 'Role-based access that scales.', color: 'purple' },
              { icon: Users, title: 'Remote Teams', desc: 'Async-friendly workflows.', color: 'emerald' }
            ].map((item, i) => (
              <div key={i} className={`audience-card ac-${i}`}>
                <div className={`ac-icon ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="ac-border" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="process-section" ref={processRef}>
        <div className={`section-inner ${processInView ? 'in-view' : ''}`}>
          <div className="section-header">
            <div className="header-line" />
            <Clock className="header-icon" />
            <span className="header-label">HOW IT WORKS</span>
            <div className="header-line" />
          </div>

          <h2 className="section-title">
            From Chaos to <span className="text-gradient-emerald">Clarity</span>
          </h2>

          <div className="process-timeline">
            <div className="timeline-track" />
            <div className="timeline-glow" />

            {[
              { num: '01', title: 'Create Your Forge', desc: 'Sign up, create your organization, and invite your team. Admins set the foundation in under 2 minutes.' },
              { num: '02', title: 'Build Projects', desc: 'Managers create projects, assign members, and define workflows. Every project is a workspace.' },
              { num: '03', title: 'Forge Tasks', desc: 'Break work into tasks, set priorities, add deadlines, and start discussions.' },
              { num: '04', title: 'Ship Together', desc: 'Track progress in real-time, celebrate completions, and iterate.' }
            ].map((step, i) => (
              <div key={i} className={`process-step step-${i}`}>
                <div className="step-node">
                  <div className="node-ring" />
                  <div className="node-core">{step.num}</div>
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits-section" ref={benefitsRef}>
        <div className={`section-inner ${benefitsInView ? 'in-view' : ''}`}>
          <div className="benefits-grid">
            <div className="benefits-left">
              <span className="benefits-label">WHY TASKFORGE</span>
              <h2 className="section-title">
                Built Different.<br />
                <span className="text-gradient-amber">Built Better.</span>
              </h2>
              <p className="benefits-desc">
                We did not set out to build another project tool. We set out to build the last one you will ever need.
              </p>

              <div className="benefits-list">
                {[
                  'No credit card required to start',
                  'Free for teams up to 5 members',
                  'Setup takes less than 2 minutes',
                  'Export your data anytime'
                ].map((item, i) => (
                  <div key={i} className="benefit-item">
                    <div className="benefit-check">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="benefits-right">
              <div className="testimonial-card">
                <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="testimonial-text">"TaskForge cut our project delivery time by 40%. The role-based portals mean everyone stays in their lane."</p>
                <div className="testimonial-author">
                  <div className="ta-avatar">SK</div>
                  <div>
                    <div className="ta-name">Sarah Kim</div>
                    <div className="ta-role">Engineering Lead, Nexa Labs</div>
                  </div>
                </div>
              </div>

              <div className="stats-row">
                {[
                  { val: '40%', label: 'Faster Delivery' },
                  { val: '3x', label: 'Team Clarity' },
                  { val: '0', label: 'Chaos Left' }
                ].map((stat, i) => (
                  <div key={i} className="stat-block">
                    <span className="stat-val">{stat.val}</span>
                    <span className="stat-lab">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" ref={ctaRef}>
        <div className="cta-bg">
          <div className="cta-orb orb-1" />
          <div className="cta-orb orb-2" />
        </div>

        <div className={`section-inner ${ctaInView ? 'in-view' : ''}`}>
          <div className="cta-rings">
            <div className="cta-ring" />
            <div className="cta-ring" />
            <div className="cta-ring" />
          </div>

          <h2 className="cta-title">
            Ready to Forge Something<br />
            <span className="text-gradient-purple">Extraordinary?</span>
          </h2>

          <p className="cta-desc">
            Join thousands of teams who have traded chaos for clarity.
          </p>

          <div className="cta-group">
            <button className="cta-btn-primary" onClick={() => navigate('/register')}>
              <span className="btn-glow" />
              <span className="btn-text">Start Building Free</span>
              <ChevronRight className="btn-icon" />
            </button>
            <button className="cta-btn-secondary" onClick={() => navigate('/login')}>
              Sign In
            </button>
          </div>

          <div className="cta-trust">
            <Shield className="w-4 h-4" />
            <span>SSL Secured &bull; No Spam &bull; Cancel Anytime</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">TF</div>
            <span className="footer-title">TaskForge</span>
            <p className="footer-tagline">Forge your projects into reality.</p>
          </div>

          {[
            { title: 'Product', links: ['Features', 'Solution', 'Dashboard'] },
            { title: 'Company', links: ['About', 'Blog', 'Contact'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] }
          ].map((col, i) => (
            <div key={i} className="footer-col">
              <h4>{col.title}</h4>
              {col.links.map((link, j) => (
                <a key={j} href="#">{link}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 TaskForge. All rights reserved.</span>
          <span className="footer-made">Crafted with precision.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;