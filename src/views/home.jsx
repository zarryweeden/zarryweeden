import React, { useCallback, useEffect } from 'react'
import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './home.css'
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


// Put these at the top of your component


const Home = (props) => {
  const formRef = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleContactSubmit = useCallback((e) => {
    e.preventDefault();

    const form = formRef.current;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("sending");

    emailjs
      .sendForm(
        "service_7d23qvx",
        "template_toc5yfn",
        formRef.current,
        "gmKBpP4sGikaXLZ54"
      )
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  useEffect(() => {
    const inputs = document.querySelectorAll(".contact-cta-input");
    const handleBlur = (e) => {
      e.target.style.borderColor = e.target.checkValidity() ? "" : "#c0392b";
    };
    inputs.forEach((input) => input.addEventListener("blur", handleBlur));
    return () => inputs.forEach((input) => input.removeEventListener("blur", handleBlur));
  }, []);

  return (
    <div className="home-container1">
      <Navigation />

      <section className="hero-section">
        <div className="hero-video-wrapper">
          <video
            src="https://videos.pexels.com/video-files/4665013/4665013-hd_1280_720_60fps.mp4"
            loop
            muted
            poster="https://images.pexels.com/videos/4665013/pictures/preview-0.jpg"
            autoPlay
            playsInline
            className="hero-video-bg"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content-block">
            <h1 className="home-hero-title hero-title">
              Engineering Intelligent Futures
            </h1>
            <p className="home-hero-subtitle hero-subtitle">
              Data Science and Business Intelligence specialist focused on building data-driven
              systems that turn information into actionable insights.
            </p>
            <div className="hero-cta-group">
              <a href="#projects">
                <div className="btn-lg btn-primary btn">
                  <span>View Featured Projects</span>
                </div>
              </a>
              <a href="#contact">
                <div className="btn-lg btn-outline btn">
                  <span>Get In Touch</span>
                </div>
              </a>
            </div>
            <div className="hero-badge-list">
              <div className="hero-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="m16 18l6-6l-6-6M8 6l-6 6l6 6" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Full-Stack Dev</span>
              </div>
              <div className="hero-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.598-6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" />
                  <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
                  <path d="M18 18a4 4 0 0 0 2-7.464" />
                  <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
                  <path d="M6 18a4 4 0 0 1-2-7.464" />
                  <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
                </svg>
                <span>AI &amp; ML Modeling</span>
              </div>
              <div className="hero-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                  <path d="M3 12a9 3 0 0 0 18 0" />
                </svg>
                <span>Data Engineering</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="showcase-section">
        <div className="showcase-container">
          <div className="showcase-header">
            <h2 className="section-title">Signature Projects</h2>
            <p className="section-subtitle">
              A curated selection of technical solutions across the full stack and AI spectrum.
            </p>
          </div>
          <div className="showcase-bento">
            <div className="bento-item bento-hero">
              <img alt="AI Neural Network Visualization"
                src="src\assets\images\ndaguard_project_cover.svg"
                className="bento-img" />
              <div className="bento-overlay">
                <div className="bento-content">
                  <span className="bento-tag">AI / ML</span>
                  <h3 className="bento-title">NDA GUARD</h3>
                  <p className="section-content">
                    AI-powered NDA analysis cross-referenced with Kenyan statutes and case law.
                  </p>
                  <div className="bento-tech">
                    <span>Legal-BERT</span>
                    <span>RAG</span>
                    <span>Llama 3.1</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bento-item">
              <img alt="Code on Screen"
                src="src\assets\images\client_management_cover.svg"
                className="bento-img" />
              <div className="bento-overlay">
                <div className="bento-content">
                  <span className="bento-tag">Software Dev</span>
                  <h3 className="bento-title">Client Management System</h3>
                  <p className="section-content">Full-stack client and finance tracker built with Django.</p>
                </div>
              </div>
            </div>
            <div className="bento-item">
              <img alt="AI Chat Interface"
                src="src\assets\images\Office Filing Activity.png"
                className="bento-img" />
              <div className="bento-overlay">
                <div className="bento-content">
                  <span className="bento-tag">NLP / LLMs</span>
                  <h3 className="bento-title">Real-Time AI Document Assistant</h3>
                  <p className="section-content">AI-powered document question answering system</p>
                </div>
              </div>
            </div>
            <div className="bento-item">
              <img alt="Data Engineering Pipes"
                src="src\assets\images\Digital Credit Card on Smartphone.png"
                className="bento-img" />
              <div className="bento-overlay">
                <div className="bento-content">
                  <span className="bento-tag">Software Dev</span>
                  <h3 className="bento-title">PesaFix</h3>
                  <p className="section-content">Finance Management System</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='services' className="services-section">
        <div className="services-wrapper">
          <div className="services-header">
            <h2 className="section-title">Core Services</h2>
            <p className="section-subtitle">Technical excellence tailored to your business needs.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="m18 16l4-4l-4-4M6 8l-4 4l4 4m8.5-12l-5 16" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="section-subtitle">Full-Stack Development</h3>
              <p className="section-content">
                Building robust, scalable web applications from frontend to backend with modern tech stacks like React, Node, and Python.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.598-6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" />
                  <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
                  <path d="M18 18a4 4 0 0 0 2-7.464" />
                  <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
                  <path d="M6 18a4 4 0 0 1-2-7.464" />
                  <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
                </svg>
              </div>
              <h3 className="section-subtitle">ML Modeling &amp; AI</h3>
              <p className="section-content">
                Designing and deploying intelligent models for classification, regression, and NLP that drive automated decision-making.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                  <path d="M3 12a9 3 0 0 0 18 0" />
                </svg>
              </div>
              <h3 className="section-subtitle">Data Engineering</h3>
              <p className="section-content">
                Architecting high-performance data pipelines and ETL processes to ensure your data is clean, accessible, and ready for analysis.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21 21l-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
              </div>
              <h3 className="section-subtitle">Technical Consulting</h3>
              <p className="section-content">
                Strategic guidance on architecture, cloud migration, and AI integration for startups and established enterprise teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id='about' className="features-section">
        <div className="features-wrapper">
          <div className="features-header">
            <h2 className="section-title">Technical Expertise</h2>
            <p className="section-subtitle">A deep dive into the tools and domains I master.</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2" />
                  <rect x="4" y="4" rx="2" width="16" height="16" />
                  <rect x="8" y="8" rx="1" width="8" height="8" />
                </svg>
              </div>
              <h4 className="section-subtitle">Production ML</h4>
              <p className="section-content">Deploying models with MLOps best practices using Docker and Kubernetes.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" rx="2" width="20" height="8" />
                  <rect x="2" y="14" rx="2" width="20" height="8" />
                  <path d="M6 6h.01M6 18h.01" />
                </svg>
              </div>
              <h4 className="section-subtitle">Scalable Web Apps</h4>
              <p className="section-content">Microservices architecture designed for high availability and low latency.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 3v16a2 2 0 0 0 2 2h16M7 16h8m-8-5h12M7 6h3" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className="section-subtitle">Data Pipelines</h4>
              <p className="section-content">Automated ETL using Airflow and Spark for complex data transformations.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 10.5L8 13l2 2.5m4-5l2 2.5l-2 2.5" />
                  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
                </svg>
              </div>
              <h4 className="section-subtitle">Cloud Architecture</h4>
              <p className="section-content">Expertise in AWS, GCP, and Azure for cost-effective infrastructure.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" rx="1" width="7" height="7" />
                  <rect x="14" y="3" rx="1" width="7" height="7" />
                  <rect x="14" y="14" rx="1" width="7" height="7" />
                  <rect x="3" y="14" rx="1" width="7" height="7" />
                </svg>
              </div>
              <h4 className="section-subtitle">Distributed Systems</h4>
              <p className="section-content">Managing concurrency and state across global node clusters.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0m1 7v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              </div>
              <h4 className="section-subtitle">Agile Delivery</h4>
              <p className="section-content">Rapid prototyping and iterative development for fast market entry.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="process-wrapper">
          <div className="process-header">
            <h2 className="section-title">How I Work</h2>
            <p className="section-subtitle">A transparent, results-driven collaboration model.</p>
          </div>
          <div className="process-steps">
            <div className="step-card">
              <div className="step-number"><span>01</span></div>
              <h4 className="section-subtitle">Discovery</h4>
              <p className="section-content">Defining goals, technical constraints, and data availability.</p>
            </div>
            <div className="step-card">
              <div className="step-number"><span>02</span></div>
              <h4 className="section-subtitle">Build</h4>
              <p className="section-content">Iterative development with frequent updates and code reviews.</p>
            </div>
            <div className="step-card">
              <div className="step-number"><span>03</span></div>
              <h4 className="section-subtitle">Validate</h4>
              <p className="section-content">Rigorous testing, model evaluation, and user feedback loops.</p>
            </div>
            <div className="step-card">
              <div className="step-number"><span>04</span></div>
              <h4 className="section-subtitle">Deploy &amp; Iterate</h4>
              <p className="section-content">Production launch followed by monitoring and continuous optimization.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="testimonials-rail-outer">
          <div className="testimonials-rail-inner">
            <div className="testimonial-card">
              <p className="section-content">
                "Zarry helped us take our music store online with a clean, professional eCommerce platform."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Maecky Otieno</strong>
                  <span>Maecky Sounds</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="section-content">
                "The client management system streamlined our operations and significantly improved how we track projects."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Sam Kent</strong>
                  <span>Founder, Daraja CloudSpace</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="section-content">
                "The insights provided were clear, actionable, and helped us uncover trends we would have missed."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>Noelle Akinyi</strong>
                  <span>Research Student</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="section-content">
                "Exceptional data engineering work. Our ETL time was cut by 60% after Zarry redesigned our pipelines."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>David Wu</strong>
                  <span>Data Director, RetailGen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='contact' className="cta-section">
        <div className="cta-wrapper">
          <div className="cta-card">
            <h2 className="section-title">Ready to build something intelligent?</h2>
            <p className="section-subtitle">
              Whether you're a startup needing a prototype or a recruiter looking for a versatile engineer, let's talk.
            </p>
            <div className="cta-actions">
              <a href="mailto:hello@zarryworks.com?subject=">
                <div className="btn-xl btn-accent btn"><span>Start a Discussion</span></div>
              </a>
              <a href="/portfolio.pdf" download="Zarry_Weeden_Portfolio.pdf">
                <div className="btn-xl btn-outline btn"><span>Browse Portfolio</span></div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-cta-section">
        <div className="contact-cta-container">
          <div className="contact-cta-grid">
            <div id='contact-' className="contact-cta-info">
              <div>
                <h3 className="section-title">Let's work together</h3>
                <p className="section-content">
                  Whether you have a specific project in mind or just want to explore how AI and
                  modern software architecture can transform your business, I'm here to help.
                </p>
              </div>
              <div className="contact-cta-details">
                <div className="contact-cta-detail-row">
                  <div className="contact-cta-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>
                      <rect width="20" height="16" x="2" y="4" rx="2"/>
                    </svg>
                  </div>
                  <div className="contact-cta-detail-text">
                    <span className="contact-cta-label">Email Me</span>
                    <span className="contact-cta-value">zarryochola@gmail.com</span>
                  </div>
                </div>
                <div className="contact-cta-detail-row">
                  <div className="contact-cta-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 6v6l4 2"/>
                    </svg>
                  </div>
                  <div className="contact-cta-detail-text">
                    <span className="contact-cta-label">Timezone</span>
                    <span className="contact-cta-value">GMT+3 (Nairobi, Kenya)</span>
                  </div>
                </div>
                <div className="contact-cta-detail-row">
                  <div className="contact-cta-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div className="contact-cta-detail-text">
                    <span className="contact-cta-label">Call Me</span>
                    <span className="contact-cta-value">+254 759 594 309</span>
                  </div>
                </div>
              </div>
              <div className="footer-social-wrap">
                <a href="https://github.com/zarryweeden" target='_blank' aria-label="GitHub">
                  <div className="footer-social-link">
                    <svg fill="none" width="24" xmlns="http://www.w3.org/2000/svg" height="24"
                      stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/>
                      <path d="M9 18c-4.51 2-5-2-7-2"/>
                    </svg>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/zarryweeden/" target='_blank' aria-label="LinkedIn">
                  <div className="footer-social-link">
                    <svg fill="none" width="24" xmlns="http://www.w3.org/2000/svg" height="24"
                      stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z"/>
                      <circle r="2" cx="4" cy="4"/>
                    </svg>
                  </div>
                </a>

                <a href="https://www.instagram.com/zarryweeden/" target='_blank' aria-label="Instagram">
                  <div className="footer-social-link">
                    <svg fill="none" width="24" xmlns="http://www.w3.org/2000/svg" height="24"
                      stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </div>
                </a>
              </div>
            </div>

            <div className="contact-cta-card">
              <form  ref={formRef} className="contact-cta-form" onSubmit={handleContactSubmit} noValidate>
                <div className="contact-cta-form-row">
                  <div className="contact-cta-field">
                    <label htmlFor="user-name" className="contact-cta-field-label">Full Name</label>
                    <input type="text" id="user-name" name="name"
                      className="contact-cta-input" placeholder="Zarry Weeden" required />
                  </div>
                  <div className="contact-cta-field">
                    <label htmlFor="user-email" className="contact-cta-field-label">Email Address</label>
                    <input type="email" id="user-email" name="email"
                      className="contact-cta-input" placeholder="hello@example.com" required />
                  </div>
                </div>
                <div className="contact-cta-field">
                  <label htmlFor="enquiry-type" className="contact-cta-field-label">Enquiry Type</label>
                  <select id="enquiry-type" name="enquiry"
                    className="contact-cta-input contact-cta-select" required defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option value="freelance">Freelance Project</option>
                    <option value="job">Job Opportunity</option>
                    <option value="open-source">Open Source Collaboration</option>
                    <option value="general">General Question</option>
                  </select>
                </div>
                <div className="contact-cta-field">
                  <label htmlFor="user-message" className="contact-cta-field-label">Message</label>
                  <textarea id="user-message" name="message"
                    className="contact-cta-input contact-cta-textarea"
                    placeholder="Tell me about your project or enquiry..."
                    required minLength={10} />
                </div>
                <button type="submit" className="btn btn-primary contact-cta-submit" disabled={status === "sending"}>
                  <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/>
                    <path d="M22 2 11 13"/>
                  </svg>
                </button>
                  {status === "success" && (
                    <p style={{ color: "green", marginTop: "8px" }}>
                      ✅ Message sent! I'll get back to you soon.
                    </p>
                  )}
                  {status === "error" && (
                    <p style={{ color: "red", marginTop: "8px" }}>
                      ❌ Something went wrong. Please email me directly at zarryochola@gmail.com
                    </p>
                  )}
                <p className="contact-cta-fallback">
                Prefer direct email?{" "}
                <a href="mailto:zarryochola@gmail.com" className="btn-link">
                  Click here to send
                </a>
              </p>
            </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home