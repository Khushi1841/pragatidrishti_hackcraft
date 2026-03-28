import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function LandingPage() {
  const [stats, setStats] = useState({ projects: 4230, funding: 8450, citizens: 120500 });
  const [mapData, setMapData] = useState([]);

  const CITY_POSITIONS = {
    Delhi: { top: '30%', left: '35%' },
    Mumbai: { top: '65%', left: '25%' },
    Pune: { top: '68%', left: '28%' },
    Lucknow: { top: '40%', left: '55%' },
    Jaipur: { top: '38%', left: '28%' },
    Bhopal: { top: '48%', left: '40%' },
    Chennai: { top: '82%', left: '46%' },
    Kolkata: { top: '55%', left: '76%' },
    Bengaluru: { top: '80%', left: '38%' },
    Hyderabad: { top: '65%', left: '42%' }
  };

  useEffect(() => {
    // Analytics fetch
    fetch('http://localhost:5000/api/public/map-data')
      .then(res => res.json())
      .then(data => setMapData(Array.isArray(data) ? data : []))
      .catch(err => console.error('Map fetch error:', err));

    // Simple counter animation
    const interval = setInterval(() => {
      setStats(prev => ({
        projects: prev.projects + Math.floor(Math.random() * 2),
        funding: prev.funding + Math.floor(Math.random() * 5),
        citizens: prev.citizens + Math.floor(Math.random() * 10)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontFamily: '"Inter", "Segoe UI", sans-serif', color: '#333', backgroundColor: '#f4f6f9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Official Banner */}
      <div style={{ backgroundColor: '#1a365d', color: 'white', padding: '0.4rem 2rem', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span>🇮🇳 Government of India</span>
          <span style={{ opacity: 0.6 }}>|</span>
          <span>Ministry of Urban Infrastructure & Development</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Skip to Main Content</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>A- | A | A+</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>हिन्दी</a>
        </div>
      </div>

      {/* Main Header */}
      <header style={{ backgroundColor: 'white', padding: '1.5rem 2rem', borderBottom: '4px solid #f97316', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Satyamev Jayate" style={{ height: '70px' }} />
            <div>
              <h1 style={{ margin: 0, fontSize: '2rem', color: '#1e3a8a', fontWeight: 800, letterSpacing: '-0.5px' }}>
                PRAGATI 2.0
              </h1>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                Pro-Active Governance And Timely Implementation
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" style={{ padding: '0.6rem 2rem', borderRadius: '4px', border: '1px solid #1e3a8a', color: '#1e3a8a', textDecoration: 'none', fontWeight: 600, transition: 'all 0.2s' }} onMouseOver={e => { e.target.style.background = '#f1f5f9'; }} onMouseOut={e => { e.target.style.background = 'transparent'; }}>Sign In</Link>
            <Link to="/signup" style={{ padding: '0.6rem 2rem', borderRadius: '4px', backgroundColor: '#1e3a8a', color: 'white', textDecoration: 'none', fontWeight: 600, boxShadow: '0 2px 4px rgba(0,0,0,0.1)', transition: 'all 0.2s' }} onMouseOver={e => { e.target.style.backgroundColor = '#1e40af'; }} onMouseOut={e => { e.target.style.backgroundColor = '#1e3a8a'; }}>Register Now</Link>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav style={{ backgroundColor: '#2563eb', color: 'white', padding: '1rem 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '2rem', fontSize: '0.95rem', fontWeight: 500 }}>
          <a href="#" style={{ color: 'white', textDecoration: 'none', paddingBottom: '4px', borderBottom: '2px solid white' }}>Home</a>
          <a href="#about" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>About Pragati</a>
          <a href="#tenders" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>Active Tenders</a>
          <a href="#citizens" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>Citizen Connect</a>
          <a href="#circulars" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>Circulars & Orders</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        backgroundImage: 'linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url("https://images.unsplash.com/photo-1590494165264-1ebe3602eb80?auto=format&fit=crop&q=80")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        color: 'white', 
        padding: '6rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>
            Building a Transparent & Modern India
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '3rem', opacity: 0.9, lineHeight: 1.6 }}>
            The official portal for monitoring public infrastructure, driven by AI cost-verification, robust blind-bidding, and direct citizen feedback.
          </p>
          <div style={{ display: 'inline-flex', gap: '1rem', backgroundColor: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
            <Link to="/signup" style={{ backgroundColor: '#f97316', color: 'white', padding: '1rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              Citizen Portal &rarr;
            </Link>
            <Link to="/signup" style={{ backgroundColor: 'white', color: '#1e3a8a', padding: '1rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              Contractor Registration
            </Link>
          </div>
        </div>
      </section>

      {/* Live Statistics */}
      <section style={{ backgroundColor: 'white', padding: '3rem 2rem', borderBottom: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f97316', marginBottom: '0.5rem' }}>{stats.projects.toLocaleString()}+</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#475569', textTransform: 'uppercase' }}>Monitored Projects</div>
          </div>
          <div style={{ width: '1px', backgroundColor: '#e2e8f0' }}></div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#2563eb', marginBottom: '0.5rem' }}>₹{stats.funding.toLocaleString()} Cr</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#475569', textTransform: 'uppercase' }}>Funds Verified by AI</div>
          </div>
          <div style={{ width: '1px', backgroundColor: '#e2e8f0' }}></div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#16a34a', marginBottom: '0.5rem' }}>{stats.citizens.toLocaleString()}+</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#475569', textTransform: 'uppercase' }}>Citizens Engaged</div>
          </div>
        </div>
      </section>

      {/* 3D Live Project Map Section */}
      <section style={{ backgroundColor: '#0f172a', padding: '5rem 2rem', overflow: 'hidden', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          
          <div style={{ flex: '1 1 500px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem', color: '#f97316' }}>Live Project Geography</h2>
            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '2rem', lineHeight: 1.6 }}>
              Visualizing infrastructure projects operating across India in real-time. Each pulsing node represents a cluster of active bidding, ongoing construction, or AI verifications.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {mapData.map(city => (
                <div key={city.city_name} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontWeight: 600 }}>{city.city_name}</span>
                  <span style={{ color: '#38bdf8', fontWeight: 800 }}>{city.live_projects} Active</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '500px', 
              aspectRatio: '0.9',
              /* 3D Isometric Transform */
              transform: 'perspective(1000px) rotateX(45deg) rotateZ(15deg)',
              transformStyle: 'preserve-3d',
              transition: 'transform 0.5s',
              filter: 'drop-shadow(-20px 30px 20px rgba(0,0,0,0.5))'
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'perspective(1000px) rotateX(35deg) rotateZ(10deg)'}
            onMouseOut={e => e.currentTarget.style.transform = 'perspective(1000px) rotateX(45deg) rotateZ(15deg)'}
            >
              {/* Silhouette of India */}
              <img 
                src="https://raw.githubusercontent.com/djaiss/mapsicon/master/all/in/vector.svg" 
                alt="India 3D Map" 
                style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'brightness(0) invert(1) opacity(0.2)' }} 
              />
              
              {/* Pulsing Dots */}
              {mapData.map(city => {
                const pos = CITY_POSITIONS[city.city_name] || { top: '50%', left: '50%' };
                return (
                  <div key={city.city_name} style={{
                    position: 'absolute',
                    top: pos.top,
                    left: pos.left,
                    transform: 'translate(-50%, -50%) rotateX(-45deg) rotateZ(-15deg)', // counter-rotate
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}>
                    {/* Pulsing dot animation */}
                    <div style={{ position: 'relative', width: '12px', height: '12px' }}>
                      <div style={{
                        position: 'absolute', width: '100%', height: '100%', backgroundColor: '#f97316', borderRadius: '50%',
                        animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite'
                      }}></div>
                      <div style={{ position: 'relative', width: '12px', height: '12px', backgroundColor: '#f97316', borderRadius: '50%', boxShadow: '0 0 10px #f97316' }}></div>
                    </div>
                    {/* Tooltip Label */}
                    <div style={{ marginTop: '0.5rem', background: 'rgba(15, 23, 42, 0.8)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)', whiteSpace: 'nowrap' }}>
                      {city.city_name}: {city.live_projects}
                    </div>
                  </div>
                );
              })}
              
              <style>{`
                @keyframes ping {
                  75%, 100% {
                    transform: scale(3.5);
                    opacity: 0;
                  }
                }
              `}</style>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="about" style={{ padding: '5rem 2rem', flex: 1 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.25rem', color: '#1e3a8a', marginBottom: '1rem', fontWeight: 700 }}>Key Initiatives & Services</h2>
            <div style={{ width: '80px', height: '4px', backgroundColor: '#f97316', margin: '0 auto' }}></div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            
            <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderTop: '4px solid #2563eb' }}>
              <div style={{ backgroundColor: '#eff6ff', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#2563eb', marginBottom: '1.5rem' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#1e3a8a', marginBottom: '1rem' }}>E-Tendering & Blind Bids</h3>
              <p style={{ color: '#64748b', lineHeight: 1.6 }}>Fair, competitive, and encrypted bidding ecosystem for empaneled contractors. View live infrastructure tenders.</p>
              <Link to="/login" style={{ display: 'inline-block', marginTop: '1.5rem', color: '#2563eb', fontWeight: 600, textDecoration: 'none' }}>View Tenders &rarr;</Link>
            </div>

            <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderTop: '4px solid #16a34a' }}>
              <div style={{ backgroundColor: '#f0fdf4', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#16a34a', marginBottom: '1.5rem' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#1e3a8a', marginBottom: '1rem' }}>AI Grievance Redressal</h3>
              <p style={{ color: '#64748b', lineHeight: 1.6 }}>Lodge complaints directly to assigned Nodal Officers via Pragati AI chatbot. Track resolution within defined SLAs.</p>
              <Link to="/login" style={{ display: 'inline-block', marginTop: '1.5rem', color: '#16a34a', fontWeight: 600, textDecoration: 'none' }}>Lodge Complaint &rarr;</Link>
            </div>

            <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderTop: '4px solid #f97316' }}>
              <div style={{ backgroundColor: '#fff7ed', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#f97316', marginBottom: '1.5rem' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#1e3a8a', marginBottom: '1rem' }}>Civic Verification</h3>
              <p style={{ color: '#64748b', lineHeight: 1.6 }}>Contribute to nation-building by submitting ground-level price surveys and rating completed project qualities.</p>
              <Link to="/login" style={{ display: 'inline-block', marginTop: '1.5rem', color: '#f97316', fontWeight: 600, textDecoration: 'none' }}>Participate &rarr;</Link>
            </div>

          </div>
        </div>
      </section>

      {/* Official Links Footer */}
      <footer style={{ backgroundColor: '#1e293b', color: '#cbd5e1', paddingTop: '4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem 3rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          <div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" style={{ height: '50px', filter: 'brightness(0) invert(1)', opacity: 0.8, marginBottom: '1rem' }} alt="Emblem" />
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1rem' }}>PRAGATI 2.0 Dashboard</h4>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, opacity: 0.8 }}>Designed and developed under the Digital India Initiative for improving governance transparency.</p>
          </div>
          <div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1.25rem' }}>Important Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 2 }}>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Prime Minister's Office</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Digital India</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>MyGov Portal</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>National Informatics Centre</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1.25rem' }}>Help & Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 2 }}>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Contact Nodal Officers</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Toll Free: 1800-11-XXXX</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Web Information Manager</a></li>
              <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#0f172a', padding: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
          <p style={{ margin: 0, opacity: 0.8 }}>
            Copyright &copy; {(new Date()).getFullYear()} Pragati Platform. All rights reserved. <br/>
            Site designed, hosted, and maintained by the National Development Council.
          </p>
        </div>
      </footer>
    </div>
  );
}
