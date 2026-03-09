import React from "react";

function App() {
  return (
    <>
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }
        body{
          font-family:'Poppins',sans-serif;
          scroll-behavior: smooth;
        }

        /* Navbar */
        .navbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:20px 8%;
          background:white;
          box-shadow:0 2px 10px rgba(0,0,0,0.08);
          position:sticky;
          top:0;
          z-index:100;
        }
        .logo{
          font-size:24px;
          font-weight:700;
          color:#2563eb;
        }
        .nav-links{
          display:flex;
          gap:25px;
          list-style:none;
        }
        .nav-links a{
          text-decoration:none;
          color:#333;
          font-weight:500;
          cursor:pointer;
          transition:0.3s;
        }
        .nav-links a:hover{
          color:#2563eb;
        }

        /* Hero */
        .hero{
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:100px 8%;
          min-height:80vh;
          background:linear-gradient(135deg,#eff6ff,#ffffff);
          gap:40px;
          flex-wrap:wrap;
        }
        .hero-text{
          max-width:500px;
        }
        .hero-text h1{
          font-size:48px;
          margin-bottom:20px;
          color:#111;
        }
        .hero-text p{
          color:#555;
          margin-bottom:30px;
          line-height:1.6;
        }
        .btn{
          padding:14px 32px;
          border:none;
          background:#2563eb;
          color:white;
          border-radius:8px;
          font-weight:600;
          cursor:pointer;
          transition:0.3s;
        }
        .btn:hover{
          background:#1e40af;
        }
        .hero img{
          width:420px;
          max-width:100%;
        }

        /* Features */
        .features{
          padding:80px 8%;
          text-align:center;
        }
        .features h2{
          font-size:32px;
          margin-bottom:50px;
        }
        .feature-grid{
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:30px;
        }
        .feature{
          padding:30px;
          border-radius:10px;
          background:white;
          box-shadow:0 5px 20px rgba(0,0,0,0.08);
          transition:0.3s;
        }
        .feature:hover{
          transform: translateY(-10px);
          box-shadow:0 10px 25px rgba(0,0,0,0.12);
        }
        .feature h3{
          margin-bottom:10px;
        }

        /* About Section */
        .about{
          padding:80px 8%;
          background:#f9fafb;
          display:flex;
          flex-wrap:wrap;
          gap:40px;
          align-items:center;
          justify-content:center;
        }
        .about img{
          width:400px;
          max-width:100%;
          border-radius:10px;
        }
        .about-text{
          max-width:500px;
        }
        .about-text h2{
          font-size:32px;
          margin-bottom:20px;
        }
        .about-text p{
          color:#555;
          line-height:1.6;
        }

        /* Contact Section */
        .contact{
          padding:80px 8%;
          text-align:center;
        }
        .contact h2{
          font-size:32px;
          margin-bottom:40px;
        }
        .contact form{
          max-width:500px;
          margin:0 auto;
          display:flex;
          flex-direction:column;
          gap:20px;
        }
        .contact input, .contact textarea{
          padding:12px;
          border:1px solid #ccc;
          border-radius:6px;
          font-size:16px;
        }
        .contact button{
          padding:14px 32px;
          border:none;
          background:#2563eb;
          color:white;
          border-radius:8px;
          font-weight:600;
          cursor:pointer;
          transition:0.3s;
        }
        .contact button:hover{
          background:#1e40af;
        }

        /* Footer */
        .footer{
          text-align:center;
          padding:30px;
          background:#111;
          color:white;
          margin-top:60px;
        }

        /* Responsive */
        @media(max-width:900px){
          .hero{
            flex-direction:column;
            text-align:center;
          }
          .hero-text h1{
            font-size:36px;
          }
          .feature-grid{
            grid-template-columns:1fr;
          }
          .about{
            flex-direction:column-reverse;
            text-align:center;
          }
          .about-text h2{
            font-size:28px;
          }
          .nav-links{
            display:none;
          }
        }
      `}</style>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MyLanding</div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero" id="hero">
        <div className="hero-text">
          <h1>Create Amazing Websites Easily</h1>
          <p>
            Build modern responsive websites using React. Fast, clean and professional design for your next project.
          </p>
          <a href="#contact"><button className="btn">Get Started</button></a>
        </div>
        <img src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png" alt="hero"/>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <h2>Our Features</h2>
        <div className="feature-grid">
          <div className="feature">
            <h3>⚡ Fast Performance</h3>
            <p>Optimized code ensures fast loading websites.</p>
          </div>
          <div className="feature">
            <h3>📱 Fully Responsive</h3>
            <p>Works perfectly on mobile, tablet and desktop.</p>
          </div>
          <div className="feature">
            <h3>🎨 Modern Design</h3>
            <p>Clean UI with beautiful typography and layout.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <img src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png" alt="about"/>
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            We are passionate developers creating fast, responsive, and modern websites. Our mission is to make web development easier for everyone with beautiful UI and seamless UX.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Your Name" required/>
          <input type="email" placeholder="Your Email" required/>
          <textarea rows="5" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 MyLanding. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;