import React, { useState, useRef } from 'react';
import './ClosingSlider.css';

const textSlides = [
  (
    <div>
      <div className="intro-box">
        AI is changing people's lives faster than laws can protect them. I see it amplifying <a className="intro-link" href="https://arxiv.org/pdf/2008.07341" target="_blank" rel="noopener noreferrer">existing inequality</a>. I have experienced that inequality myself, but I've been privileged enough to study it systematically, hopefully even as a career. My lifelong hope is to learn how algorithms can support marginalized communities.
      </div>
      <div className="keywords-wrap">
        <div className="keywords-block">
          <span className="keywords-title">Research Interests</span>
          <ul className="keywords-list">
            <li>Human-AI interaction in decision making</li>
            <li>Explainable and trustworthy AI</li>
            <li>Operational AI ethics</li>
            <li>AI for social good</li>
          </ul>
        </div>
      </div>
    </div>
  ),
  (
    <div style={{ textAlign: 'left' }}>
      <strong style={{ color: '#7A8C74' }}>"Who does our technology actually serve?" </strong>
      It's critical to consider:
      <ul className="consider-list">
        <li data-num="(1)">the psychology that misleads researchers and end users into over-relying on possibly hallucinating black-box models,</li>
        <li data-num="(2)">the invisible labor costs and environmental costs that only humans, not algorithms, can identify,</li>
        <li data-num="(3)">who benefits and who bears the consequences when AI's promise is oversold, and how that deepens inequality.</li>
      </ul>
    </div>
  ),
  (
    <div>
      <p className="quote-lead">
        Before we hand our decision-making to machines that learn from us, it helps to remember how fickle our judgements already are. As a cat once put it:
      </p>
      <figure className="quote">
        <blockquote>The world's evaluations of an individual's social worth, like the slits in my eyeballs, change with time and circumstance. In point of fact my pupil-slits vary but modestly between broad and narrow, but mankind's judgements turn somersaults and cartwheels for no conceivable reason.</blockquote>
        <figcaption>— <span className="quote-author">Natsume Sōseki</span>, <cite>I Am a Cat</cite> /ᐠ - ˕ -マ (1905–1906)</figcaption>
      </figure>
    </div>
  )
];

const ClosingSlider = () => {
  const [index, setIndex] = useState(0);
  const sliderRef = useRef(null);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? textSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === textSlides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="closing-slider" ref={sliderRef}>
        <div className="slide-wrapper">
            {textSlides.map((slide, i) => (
                <div
                    key={i}
                    className={`closing-text slide ${i === index ? 'active' : ''}`}
                    aria-hidden={i !== index}
                >
                    {slide}
                </div>
            ))}
        </div>
        <div className="nav-controls">
            <button className="arrow left" onClick={prevSlide}>&lt;</button>
            <div className="dots">
            {textSlides.map((_, i) => (
                <button
                key={i}
                className={`dot ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
                ></button>
            ))}
            </div>
            <button className="arrow right" onClick={nextSlide}>&gt;</button>
        </div>
        </div>
  );
};

export default ClosingSlider;
