import React, { useState } from 'react';
import './ReconciliationAnimation.css';

const ReconciliationAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeStep, setActiveStep] = useState(null);
  const [virtualCount, setVirtualCount] = useState(0);
  const [realCount, setRealCount] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [highlightedElements, setHighlightedElements] = useState([]);
  const [changedElements, setChangedElements] = useState([]);

  const domElements = [
    { id: 'header', label: 'Header', content: 'Welcome to React' },
    { id: 'counter', label: 'Counter', content: 'Count: ' },
    { id: 'button', label: 'Button', content: 'Click Me' },
    { id: 'footer', label: 'Footer', content: '© 2025 React App' }
  ];

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const resetAnimation = () => {
    setIsAnimating(false);
    setActiveStep(null);
    setVirtualCount(0);
    setRealCount(0);
    setIsScanning(false);
    setIsComparing(false);
    setHighlightedElements([]);
    setChangedElements([]);
  };

  const startReconciliationAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Step 1: User interaction
    setActiveStep(1);
    await sleep(1000);

    // Step 2: Create new Virtual DOM with changes
    setActiveStep(2);
    setVirtualCount(5);
    setChangedElements(['virtual-counter']);
    await sleep(1500);
    setChangedElements([]);

    // Step 3: Start comparing (Diffing)
    setActiveStep(3);
    setIsComparing(true);
    setIsScanning(true);
    await sleep(2000);
    setIsScanning(false);
    setIsComparing(false);

    // Step 4: Find differences
    setActiveStep(4);
    setHighlightedElements(['real-counter', 'virtual-counter']);
    await sleep(2000);

    // Step 5: Update Real DOM
    setActiveStep(5);
    await sleep(300);
    setRealCount(5);
    await sleep(2000);
    
    setHighlightedElements([]);
    setIsAnimating(false);
  };

  const steps = [
    { id: 1, text: 'User interaction triggers state change' },
    { id: 2, text: 'React creates a new Virtual DOM' },
    { id: 3, text: 'Compares Virtual DOM with Real DOM (Diffing)' },
    { id: 4, text: 'Finds the differences' },
    { id: 5, text: 'Updates only changed elements in Real DOM' }
  ];

  return (
    <div className="reconciliation-container">
      <h1>⚛️ React Reconciliation Process</h1>
      <p className="subtitle">Understanding how React efficiently updates the DOM</p>

      <div className={`dom-container ${isComparing ? 'comparing' : ''}`}>
        <div className="dom-block real-dom">
          <div className="dom-title">Real DOM</div>
          <div className="dom-elements">
            {isScanning && <div className="scan-line"></div>}
            {domElements.map(element => (
              <div
                key={`real-${element.id}`}
                className={`element ${
                  highlightedElements.includes(`real-${element.id}`) ? 'highlight' : ''
                }`}
              >
                <div className="element-label">{element.label}</div>
                <div className="element-content">
                  {element.id === 'counter' ? `${element.content}${realCount}` : element.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="comparison-arrow">⟷</div>

        <div className="dom-block virtual-dom">
          <div className="dom-title">Virtual DOM (New)</div>
          <div className="dom-elements">
            {isScanning && <div className="scan-line"></div>}
            {domElements.map(element => (
              <div
                key={`virtual-${element.id}`}
                className={`element ${
                  highlightedElements.includes(`virtual-${element.id}`) ? 'highlight' : ''
                } ${
                  changedElements.includes(`virtual-${element.id}`) ? 'changed' : ''
                }`}
              >
                <div className="element-label">{element.label}</div>
                <div className="element-content">
                  {element.id === 'counter' ? `${element.content}${virtualCount}` : element.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="process-steps">
        {steps.map(step => (
          <div
            key={step.id}
            className={`step ${activeStep === step.id ? 'active' : ''}`}
          >
            <div className="step-number">{step.id}</div>
            <div className="step-text">{step.text}</div>
          </div>
        ))}
      </div>

      <div className="controls">
        <button onClick={startReconciliationAnimation} disabled={isAnimating}>
          Start Animation
        </button>
        <button onClick={resetAnimation}>Reset</button>
      </div>
    </div>
  );
};

export default ReconciliationAnimation;

