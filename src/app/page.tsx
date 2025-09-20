"use client";

import React, { useEffect, useState } from "react";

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
          <a href="#tasks" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Tasks</a>
          <a href="#pricing" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Pricing</a>
          <a href="#feedback" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Feedback</a>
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

      {/* Team */}
      <section id="team" style={{ padding: "60px 20px", backgroundColor: "#f9fafb", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Our Team</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <TeamMember img="https://randomuser.me/api/portraits/men/32.jpg" name="Ali Khan" exp="5 Years" salary="$2000/month" timing="9AM - 6PM" />
          <TeamMember img="https://randomuser.me/api/portraits/women/44.jpg" name="Sara Ahmed" exp="3 Years" salary="$1500/month" timing="10AM - 5PM" />
          <TeamMember img="https://randomuser.me/api/portraits/men/52.jpg" name="Usman Malik" exp="7 Years" salary="$2500/month" timing="8AM - 4PM" />
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Our Services</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <ServiceCard title="Web Development" desc="Modern websites and apps tailored for your business needs." />
          <ServiceCard title="Digital Marketing" desc="Boost your brand presence with smart marketing strategies." />
          <ServiceCard title="Consultancy" desc="Expert advice to grow your startup into a strong business." />
        </div>
      </section>

      {/* Completed Tasks */}
      <section id="tasks" style={{ padding: "60px 20px", textAlign: "center", backgroundColor: "#f9fafb" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Completed Tasks</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <CounterCard target={500} label="Websites Delivered" />
          <CounterCard target={300} label="Marketing Campaigns" />
          <CounterCard target={200} label="Consultancy Projects" />
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="pricing" style={{ padding: "60px 20px", textAlign: "center", backgroundColor: "white" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Pricing Plans</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <PricingCard title="Starter" price="$99" features={["Basic Website", "Email Support", "1 Month Free Hosting"]} />
          <PricingCard title="Business" price="$199" features={["Advanced Website", "Priority Support", "SEO Optimization"]} />
          <PricingCard title="Enterprise" price="$399" features={["Custom Website", "24/7 Support", "Dedicated Manager"]} />
        </div>
      </section>

      {/* Feedback */}
      <section id="feedback" style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontWeight: "bold", fontSize: "28px", color: "#1e3a8a" }}>Client Feedback</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <FeedbackCard feedback="BizPro completely transformed our online presence. Highly recommended!" name="Ahmed R." />
          <FeedbackCard feedback="Professional team and great results. Our sales doubled in 6 months." name="Fatima K." />
          <FeedbackCard feedback="They understand startups really well. Great support and ideas!" name="John D." />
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

/* ---- Small Components ---- */

function TeamMember({ img, name, exp, salary, timing }: { img: string; name: string; exp: string; salary: string; timing: string }) {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "260px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
      <img src={img} alt={name} style={{ width: "90px", height: "90px", borderRadius: "50%", margin: "0 auto 15px" }} />
      <h3 style={{ fontWeight: "bold" }}>{name}</h3>
      <p>💼 Experience: {exp}</p>
      <p>💰 Salary: {salary}</p>
      <p>⏰ Timing: {timing}</p>
    </div>
  );
}

function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "280px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function CounterCard({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / 100);
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(interval);
      }
      setCount(start);
    }, 30);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "240px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontWeight: "bold" }}>{count}+</h3>
      <p>{label}</p>
    </div>
  );
}

function PricingCard({ title, price, features }: { title: string; price: string; features: string[] }) {
  return (
    <div style={{ background: "#f9fafb", padding: "20px", borderRadius: "8px", width: "260px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ fontWeight: "bold", marginBottom: "10px", color: "#1e3a8a" }}>{title}</h3>
      <h2 style={{ fontWeight: "bold", fontSize: "24px", margin: "10px 0" }}>{price}</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: "10px 0" }}>
        {features.map((f, i) => (
          <li key={i} style={{ marginBottom: "8px" }}>✔ {f}</li>
        ))}
      </ul>
      <button style={{ background: "#1e3a8a", color: "white", padding: "8px 20px", border: "none", borderRadius: "5px", cursor: "pointer" }}>
        Choose Plan
      </button>
    </div>
  );
}

function FeedbackCard({ feedback, name }: { feedback: string; name: string }) {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "280px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)", fontStyle: "italic" }}>
      <p>"{feedback}"</p>
      <h4 style={{ marginTop: "10px", fontWeight: "bold", fontStyle: "normal" }}>- {name}</h4>
    </div>
  );
}
