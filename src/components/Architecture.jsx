import React, { useState } from 'react';
import { Workflow, Cpu, ShieldCheck, Layers, Copy, Check, Terminal, FileCode2 } from 'lucide-react';
import { mockArchitectureSnippets } from '../data/mock';

const iconMap = {
  'json-engine': Workflow,
  'bullmq-worker': Cpu,
  'okta-iam': ShieldCheck,
  'camunda-orchestration': Layers,
};

const Architecture = () => {
  const [activeTabId, setActiveTabId] = useState(mockArchitectureSnippets[0].id);
  const [copied, setCopied] = useState(false);

  let activeSnippet = mockArchitectureSnippets[0];
  for (let i = 0; i < mockArchitectureSnippets.length; i++) {
    if (mockArchitectureSnippets[i].id === activeTabId) {
      activeSnippet = mockArchitectureSnippets[i];
      break;
    }
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabButtons = [];
  for (let i = 0; i < mockArchitectureSnippets.length; i++) {
    const item = mockArchitectureSnippets[i];
    const IconComponent = iconMap[item.id] || Workflow;
    const isActive = item.id === activeTabId;

    tabButtons.push(
      <button
        key={item.id}
        onClick={() => setActiveTabId(item.id)}
        className={`arch-tab-btn ios-specular ${isActive ? 'active' : ''}`}
      >
        <div className="arch-tab-icon-wrap">
          <IconComponent size={22} />
        </div>
        <div>
          <h3 className="arch-tab-title">{item.title}</h3>
          <p className="arch-tab-subtitle">{item.subtitle}</p>
          <span className="arch-tab-metric-pill">{item.metric}</span>
        </div>
      </button>
    );
  }

  const highlightItems = [];
  if (activeSnippet.highlights) {
    for (let i = 0; i < activeSnippet.highlights.length; i++) {
      highlightItems.push(
        <li key={i}>{activeSnippet.highlights[i]}</li>
      );
    }
  }

  const tagPills = [];
  if (activeSnippet.tags) {
    for (let i = 0; i < activeSnippet.tags.length; i++) {
      tagPills.push(
        <span key={i} className="arch-tag">
          {activeSnippet.tags[i]}
        </span>
      );
    }
  }

  return (
    <section id="architecture" className="section-wrapper architecture-section">
      <div className="section-container">
        <div>
          <div className="section-header-pill">
            <Terminal size={14} />
            <span>Architecture & Systems</span>
          </div>
          <h2 className="section-title">Production Engineering Highlights</h2>
          <p className="section-subtitle">
            A deep dive into declarative state machines, asynchronous job workers,
            enterprise identity orchestration, and process automation engineered for production.
          </p>
        </div>

        <div className="architecture-layout">
          {/* Left Column: iOS Split-View Tab Selector */}
          <div className="architecture-tabs-column">
            {tabButtons}
          </div>

          {/* Right Column: iOS Liquid Glass Code Sheet */}
          <div className="code-preview-window ios-specular">
            <div className="code-window-header">
              <div className="ios-file-badge">
                <FileCode2 size={16} />
                <span className="window-filename">{activeSnippet.fileName}</span>
                <span className="ios-lang-pill">{activeSnippet.language}</span>
              </div>

              <button
                className="window-copy-btn"
                onClick={handleCopyCode}
                title="Copy code snippet"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="code-content-box">
              <pre>
                <code>{activeSnippet.code}</code>
              </pre>
            </div>

            <div className="code-window-footer">
              {activeSnippet.impact && (
                <p className="arch-impact-note">{activeSnippet.impact}</p>
              )}

              <ul className="arch-highlights-list">
                {highlightItems}
              </ul>

              <div className="arch-tags-row">
                {tagPills}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
