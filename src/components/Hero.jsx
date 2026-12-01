import React, { useState } from "react";
import { ArrowRight, Copy, Check, Terminal, Sparkles, GitBranch } from "lucide-react";
import { mockImpactStats } from "../data/mock";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("gokulstsk@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const metricCards = [];
  for (let i = 0; i < mockImpactStats.length; i++) {
    const stat = mockImpactStats[i];
    metricCards.push(
      <div key={i} className="ios-metric-widget ios-specular">
        <div className="ios-metric-value">{stat.value}</div>
        <div className="ios-metric-label">{stat.label}</div>
        <div className="ios-metric-desc">{stat.description}</div>
      </div>,
    );
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-aura-1"></div>
      <div className="hero-aura-2"></div>

      <div className="hero-content-wrapper">
        {/* iOS 27 Spatial Glass Frame */}
        <div className="ios-spatial-frame ios-specular">
          {/* Dynamic Activity Top Bar */}
          <div className="ios-sheet-topbar">
            <div className="ios-live-pill">
              <div className="status-dot-pulse"></div>
              <span>Open to Opportunities</span>
            </div>

            <div className="ios-topbar-center">
              <Sparkles size={13} />
              <span>gokul-s · portfolio</span>
            </div>

            <div className="ios-topbar-chip">
              <GitBranch size={12} />
              <span>main</span>
            </div>
          </div>

          {/* Spatial Hero Body */}
          <div className="ios-hero-body">
            {/* Left: Identity & Liquid Glass CTAs */}
            <div className="ios-intro-column">
              <div className="ios-eyebrow-pill">
                <span>Available for Software Engineer / Full Stack Roles</span>
              </div>

              <h1 className="ios-hero-title">
                <span className="ios-title-white">GOKUL</span>{" "}
                <span className="ios-title-navy-ice">S</span>
              </h1>

              <div className="ios-role-badge-row">
                <span className="ios-role-pill">Full Stack Engineer</span>
                <span className="ios-role-sub">· Systems & BPM</span>
              </div>

              <p className="ios-hero-description">
                I design and engineer secure, scalable, and high-performance web applications.
                Specializing in end-to-end full-stack systems, declarative JSON case engines,
                fault-tolerant asynchronous queues, and enterprise process automation.
              </p>

              <div className="ios-cta-toolbar">
                <button className="ios-btn-primary" onClick={() => scrollToSection("architecture")}>
                  <Terminal size={16} />
                  <span>Explore Architecture</span>
                  <ArrowRight size={15} />
                </button>

                <button className="ios-btn-glass" onClick={() => scrollToSection("projects")}>
                  <span>View Projects</span>
                </button>

                <button className="ios-btn-icon" onClick={copyEmail} title="Copy Email Address">
                  {copied ? (
                    <>
                      <Check size={16} />
                      <span className="ios-copy-label">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span className="ios-copy-label">Copy Mail</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: iOS Control Center & System Profile Console */}
            <div className="ios-console-column">
              <div className="ios-control-telemetry">
                <div className="ios-mini-tile">
                  <div className="ios-mini-tile-label">Core Stack</div>
                  <div className="ios-mini-tile-value">React 19 · Node</div>
                </div>
                <div className="ios-mini-tile">
                  <div className="ios-mini-tile-label">Engine</div>
                  <div className="ios-mini-tile-value">Camunda BPM</div>
                </div>
                <div className="ios-mini-tile">
                  <div className="ios-mini-tile-label">Availability</div>
                  <div className="ios-mini-tile-value">99.9% Uptime</div>
                </div>
              </div>

              <div className="ios-terminal-view">
                <div className="terminal-line">
                  <span className="term-prompt">➜</span>{" "}
                  <span className="term-path">~/portfolio</span>{" "}
                  <span className="term-branch">git:(main)</span>{" "}
                  <span className="term-command">whoami</span>
                </div>
                <div className="term-output term-highlight">
                  Gokul S — Full Stack & Workflow Systems Engineer
                </div>

                <div className="terminal-line" style={{ marginTop: "14px" }}>
                  <span className="term-prompt">➜</span>{" "}
                  <span className="term-path">~/portfolio</span>{" "}
                  <span className="term-branch">git:(main)</span>{" "}
                  <span className="term-command">cat system_profile.json</span>
                </div>
                <div className="term-code-block">
                  <span className="term-bracket">&#123;</span>
                  <br />
                  &nbsp;&nbsp;<span className="term-key">"role"</span>:{" "}
                  <span className="term-string">"Software Developer 2"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="term-key">"stack"</span>:{" "}
                  <span className="term-bracket">[</span>
                  <span className="term-string">"React 19"</span>,{" "}
                  <span className="term-string">"Node.js"</span>,{" "}
                  <span className="term-string">"MySQL"</span>,{" "}
                  <span className="term-string">"BullMQ"</span>
                  <span className="term-bracket">]</span>,
                  <br />
                  &nbsp;&nbsp;<span className="term-key">"workflow"</span>:{" "}
                  <span className="term-string">"Camunda BPM & JSON Case Engine"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="term-key">"uptime"</span>:{" "}
                  <span className="term-number">99.9</span>,
                  <br />
                  &nbsp;&nbsp;<span className="term-key">"status"</span>:{" "}
                  <span className="term-green">"● Open to Opportunities"</span>
                  <br />
                  <span className="term-bracket">&#125;</span>
                </div>

                <div className="terminal-line" style={{ marginTop: "14px" }}>
                  <span className="term-prompt">➜</span>{" "}
                  <span className="term-path">~/portfolio</span>{" "}
                  <span className="term-branch">git:(main)</span>{" "}
                  <span className="term-cursor">█</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* iOS Home / Lock Screen Bento Metrics Widgets */}
        <div className="ios-metrics-bar">{metricCards}</div>
      </div>
    </section>
  );
};

export default Hero;
