import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import myPic from './assets/vassu-pic.jpg'; 

const Dashboard = () => {
  const navigate = useNavigate();
  
  const courses = [
    { id: 1, name: 'HTML5', desc: 'Web Structure Mastery' },
    { id: 2, name: 'CSS3', desc: 'Modern Design & Styling' },
    { id: 3, name: 'JavaScript', desc: 'Logic & Interactivity' },
    { id: 4, name: 'React JS', desc: 'Advanced Frontend' }
  ];

  const handleLogout = () => {
    navigate('/login');
  };
  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-left">
          <div className="nav-brand">
            <span className="v-letter">V</span>
            <span className="a-letter">A</span>
            <span className="s-letter">S</span>
            <span className="s2-letter">S</span>
            <span className="u-letter">U</span>
            <span className="tech-text">'S TECH PATH</span>
          </div>
        </div>
       
        <div className="nav-right">
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <div className="welcome-text">
            <h1 style={{color:'orange'}}>VASSU'S TECH PATH</h1>
            <p>Unlock your potential Today.</p>
          </div>

          <div className="signature-area">
            <div className="vassu-profile-frame">
              <img src={myPic} alt="Vasanthi" className="vassu-main-img" />
            </div>
            <p className="vassu-sign">Vasanthi</p>
          </div>
        </div>
      </header>

      <main className="courses-container">
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <h3>{course.name}</h3>
              <p>{course.desc}</p>
              <button className="start-btn" onClick={() => navigate('/course/html')}>
                Continue Learning
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;