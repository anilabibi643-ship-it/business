"use client";

import React from "react";

export default function Page() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f4", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#1e3a8a",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
        }}
      >
        <h1 style={{ fontWeight: "bold", fontSize: "22px" }}>BizPro</h1>
        <div>
          <a href="#home" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Home</a>
          <a href="#about" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>About</a>
          <a href="#team" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Team</a>
          <a href="#services" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Services</a>
          <a href="#contact" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Contact</a>
        </div>
      </nav>

      {/* Banner */}
      <section
        id="home"
        style={{
          height: "70vh",
          background: "linear-gradient(to right, #1e3a8a, #3b82f6)",
          color: "white",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h2 style={{ fontSize: "45px", fontWeight: "bold" }}>Grow Your Business With Us</h2>
        <p style={{ marginTop: "15px", fontSize: "18px", maxWidth: "600px" }}>
          We provide modern solutions for startups and enterprises to boost growth, sales, and productivity.
        </p>
        <button
          style={{
            marginTop: "20px",
            backgroundColor: "white",
            color: "#1e3a8a",
            padding: "12px 25px",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </section>

      {/* About Us */}
      <section id="about" style={{ padding: "60px 20px", textAlign: "center", backgroundColor: "white" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>About Us</h2>
        <p style={{ marginTop: "15px", fontSize: "17px", maxWidth: "700px", marginInline: "auto", lineHeight: "1.6" }}>
          At <b>BizPro</b>, we specialize in helping businesses transform their ideas into success.  
          With years of experience in web development, digital marketing, and business consultancy,  
          we aim to deliver innovative solutions tailored to your goals.  
          Our mission is simple: <b>Grow Together and Succeed Together</b>.
        </p>
      </section>

      {/* Team Members */}
      <section id="team" style={{ padding: "60px 20px", backgroundColor: "#f9fafb", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Our Team</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          {/* Member 1 */}
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "260px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Ali Khan" style={{ width: "90px", height: "90px", borderRadius: "50%", margin: "0 auto 15px" }} />
            <h3 style={{ fontWeight: "bold" }}>Ali Khan</h3>
            <p>💼 Experience: 5 Years</p>
            <p>💰 Salary: $2000/month</p>
            <p>⏰ Timing: 9AM - 6PM</p>
          </div>
          {/* Member 2 */}
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "260px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sara Ahmed" style={{ width: "90px", height: "90px", borderRadius: "50%", margin: "0 auto 15px" }} />
            <h3 style={{ fontWeight: "bold" }}>Sara Ahmed</h3>
            <p>💼 Experience: 3 Years</p>
            <p>💰 Salary: $1500/month</p>
            <p>⏰ Timing: 10AM - 5PM</p>
          </div>
          {/* Member 3 */}
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "260px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="Usman Malik" style={{ width: "90px", height: "90px", borderRadius: "50%", margin: "0 auto 15px" }} />
            <h3 style={{ fontWeight: "bold" }}>Usman Malik</h3>
            <p>💼 Experience: 7 Years</p>
            <p>💰 Salary: $2500/month</p>
            <p>⏰ Timing: 8AM - 4PM</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Our Services</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "280px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Web Development</h3>
            <p>Modern websites and apps tailored for your business needs.</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "280px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Digital Marketing</h3>
            <p>Boost your brand presence with smart marketing strategies.</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "280px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Consultancy</h3>
            <p>Expert advice to grow your startup into a strong business.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Contact Us</h2>
        <form style={{ display: "inline-block", textAlign: "left", border: "2px solid #3b82f6", borderRadius: "8px", padding: "20px", marginTop: "20px" }}>
          <input type="text" placeholder="Your Name" style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid #3b82f6" }} />
          <input type="email" placeholder="Your Email" style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid #3b82f6" }} />
          <textarea placeholder="Your Message" rows={4} style={{ display: "block", margin: "10px 0", padding: "10px", width: "300px", border: "1px solid #3b82f6" }}></textarea>
          <button type="submit" style={{ background: "#1e3a8a", color: "white", padding: "10px 20px", border: "none", cursor: "pointer" }}>
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#1e3a8a", color: "white", textAlign: "center", padding: "15px" }}>
        © 2025 BizPro. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <a href="https://facebook.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>📘</a>
        <a href="https://twitter.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>🐦</a>
        <a href="https://linkedin.com" target="_blank" style={{ display: "block", margin: "5px", fontSize: "24px" }}>💼</a>
      </div>
    </div>
  );
}
