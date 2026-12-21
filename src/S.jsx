import './App.css'
import chatbot from './components/chatbot.jsx'


function App() {
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h2>🌿 Healix</h2>

        <p className="menu-title">MAIN MENU</p>

        <a href="#home" className="active">🏠 Dashboard</a>
        <a href="#chatbot-section">🤖 AI Chatbot</a>
        <a href="#lab">🧪 Book Lab Test</a>
        <a href="#doctor">👨‍⚕️ Tele Consultation</a>
        <a href="#ambulance">🚑 Ambulance</a>

        <p className="menu-title">ACCOUNT</p>

        <a href="#profile">👤 My Profile</a>
        <a href="#history">📋 Booking History</a>
        <a href="#contact">⚙️ Settings</a>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">
          <h2>Dashboard</h2>

          <div className="user-info">
            <span>Welcome!</span>
            <span className="avatar">👤</span>
          </div>
        </header>

        {/* WELCOME */}
        <section className="welcome" id="home">

          <div>
            <h1>Your Health, Our Priority ❤️</h1>

            <p>
              Welcome to Healix. Manage your healthcare
              services in one place.
            </p>
          </div>

          <div className="welcome-icon">🩺</div>

        </section>

        {/* HEALTHCARE SERVICES */}
        <section className="dashboard-section">

          <h2>Healthcare Services</h2>

          <p>Choose a service to get started.</p>

          <div className="service-container">

            {/* AI CHATBOT */}
            <div className="service-card">

              <div>🤖</div>

              <h3>AI Health Chatbot</h3>

              <p>
                Get basic health information and assistance.
              </p>

              <button
                onClick={() =>
                  document.getElementById('chatbot-section')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Start Chat →
              </button>

            </div>

            {/* LAB TEST */}
            <div className="service-card" id="lab">

              <div>🧪</div>

              <h3>Book Lab Test</h3>

              <p>
                Book laboratory tests and sample collection.
              </p>

              <button>Book Now →</button>

            </div>

            {/* DOCTOR */}
            <div className="service-card" id="doctor">

              <div>👨‍⚕️</div>

              <h3>Tele Consultation</h3>

              <p>
                Connect with healthcare professionals.
              </p>

              <button>Consult Now →</button>

            </div>

            {/* AMBULANCE */}
            <div className="service-card" id="ambulance">

              <div>🚑</div>

              <h3>Ambulance Service</h3>

              <p>
                Request emergency ambulance assistance.
              </p>

              <button>Get Help →</button>

            </div>

          </div>

        </section>

        {/* AI CHATBOT SECTION */}
        <section id="chatbot-section">

          <h2>🤖 AI Healthcare Assistant</h2>

          <p>
            Ask your healthcare-related questions.
          </p>

          <Chatbot />

        </section>

        {/* ACCOUNT */}
        <section className="bottom-section">

          <div id="profile">
            <h3>👤 My Profile</h3>
            <p>Manage your personal information.</p>
          </div>

          <div id="history">
            <h3>📋 Booking History</h3>
            <p>View your previous bookings.</p>
          </div>

        </section>

        {/* FOOTER */}
        <footer id="contact">
          © 2026 Healix | Your Health, Our Priority
        </footer>

      </main>

    </div>
  )
}

export default App