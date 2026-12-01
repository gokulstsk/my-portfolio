import React, { useState } from "react";
import { Mail, Linkedin, Github, ArrowUp, Copy, Check, Send, Sparkles, Radio } from "lucide-react";

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("gokulstsk@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="footer-wrapper">
      <div className="section-container">
        {/* iOS 27 Liquid Glass Connect Sheet */}
        <div className="ios-connect-sheet ios-specular">
          <div className="ios-sheet-header">
            <div className="ios-sheet-title">
              <Radio size={14} />
              <span>Connect · Reach Out & Network</span>
            </div>

            <div className="ios-sheet-grabber" aria-hidden="true"></div>

            <div className="ios-sheet-status">
              <span className="ios-pulse-mini"></span>
              <span>Network: Active</span>
            </div>
          </div>

          <div className="ios-sheet-body">
            {/* Left: Message & Contact Triggers */}
            <div className="ios-sheet-intro">
              <div className="ios-eyebrow-pill">
                <div className="status-dot-pulse"></div>
                <span>Available for Full-Time Roles & Collaborations</span>
              </div>

              <h2 className="ios-sheet-heading">
                Let’s build scalable systems{" "}
                <span className="ios-heading-accent">together.</span>
              </h2>

              <p className="ios-sheet-desc">
                I am actively open to discussing full-time software engineering roles,
                high-throughput web platforms, and workflow automation opportunities.
                Feel free to reach out directly.
              </p>

              <div className="ios-contact-actions">
                <a href="mailto:gokulstsk@gmail.com" className="ios-btn-primary">
                  <Send size={16} />
                  <span>Send Message</span>
                </a>

                <button className="ios-btn-glass" onClick={copyEmail} title="Copy Email to Clipboard">
                  {copied ? (
                    <>
                      <Check size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="ios-response-chip">
                <Sparkles size={13} />
                <span>Typical response time: within 24 hours</span>
              </div>
            </div>

            {/* Right: iOS App Icon Dock Tiles */}
            <div className="ios-dock-list">
              <a
                href="https://www.linkedin.com/in/gokulstsk/"
                target="_blank"
                rel="noopener noreferrer"
                className="ios-dock-tile"
              >
                <div className="ios-dock-tile-icon ios-icon-navy">
                  <Linkedin size={22} />
                </div>
                <div className="ios-dock-tile-info">
                  <div className="ios-dock-tile-title">LinkedIn</div>
                  <div className="ios-dock-tile-sub">Professional Network · in/gokulstsk</div>
                </div>
                <span className="ios-dock-tile-arrow">↗</span>
              </a>

              <a
                href="https://github.com/gokulstsk"
                target="_blank"
                rel="noopener noreferrer"
                className="ios-dock-tile"
              >
                <div className="ios-dock-tile-icon ios-icon-white">
                  <Github size={22} />
                </div>
                <div className="ios-dock-tile-info">
                  <div className="ios-dock-tile-title">GitHub</div>
                  <div className="ios-dock-tile-sub">Code Repositories · @gokulstsk</div>
                </div>
                <span className="ios-dock-tile-arrow">↗</span>
              </a>

              <a href="mailto:gokulstsk@gmail.com" className="ios-dock-tile">
                <div className="ios-dock-tile-icon ios-icon-black">
                  <Mail size={22} />
                </div>
                <div className="ios-dock-tile-info">
                  <div className="ios-dock-tile-title">Direct Mail</div>
                  <div className="ios-dock-tile-sub">Inbox · gokulstsk@gmail.com</div>
                </div>
                <span className="ios-dock-tile-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: iOS Floating Glass Capsule */}
        <div className="ios-footer-bar">
          <div className="ios-footer-brand">
            <span className="ios-brand-dot"></span>
            <span>© {new Date().getFullYear()} Gokul S · Engineered with React 19 & Webpack 5</span>
          </div>

          <button className="ios-back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
