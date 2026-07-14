import { useEffect, useRef } from 'react';
import { personalInfo } from '../../data/resume';
import { useMousePosition } from '../../hooks/useMousePosition';
import './Hero.scss';

export function Hero() {
  const contentRef = useRef(null);
  const { x, y } = useMousePosition();

  useEffect(() => {
    if (!contentRef.current || x < 0) return;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const offsetX = (x - centerX) / centerX;
    const offsetY = (y - centerY) / centerY;
    contentRef.current.style.transform = `translate(${offsetX * 8}px, ${offsetY * 6}px)`;
  }, [x, y]);

  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />

        <div className="hero__coins" aria-hidden="true">
          <span className="hero__coin hero__coin--1">₸</span>
          <span className="hero__coin hero__coin--2">%</span>
          <span className="hero__coin hero__coin--3">₸</span>
        </div>

        <svg className="hero__chart" viewBox="0 0 400 200" fill="none" aria-hidden="true">
          <path
            className="hero__chart-area"
            d="M0 200 L0 160 L60 140 L120 150 L180 100 L240 110 L300 60 L360 40 L400 20 L400 200 Z"
            fill="url(#areaGradient)"
          />
          <path
            className="hero__chart-line"
            d="M0 160 L60 140 L120 150 L180 100 L240 110 L300 60 L360 40 L400 20"
            stroke="url(#chartGradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="400" y2="0">
              <stop offset="0%" stopColor="#c9a227" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="200">
              <stop offset="0%" stopColor="#c9a227" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="hero__content" ref={contentRef}>
        <div className="hero__badge hero__animate hero__animate--1">
          <span className="hero__badge-dot" />
          {personalInfo.availability}
        </div>

        <h1 className="hero__title hero__animate hero__animate--2">
          {personalInfo.name}
        </h1>

        <p className="hero__role hero__animate hero__animate--3">
          {personalInfo.title}
        </p>

        <p className="hero__tagline hero__animate hero__animate--3">
          {personalInfo.tagline}
        </p>

        <p className="hero__print-contact">
          {personalInfo.phone} · {personalInfo.email} · {personalInfo.location}
        </p>

        <p className="hero__meta hero__animate hero__animate--4">
          <span>{personalInfo.location}</span>
          <span className="hero__meta-divider">·</span>
          <span>{personalInfo.age} года</span>
        </p>

        <div className="hero__actions hero__animate hero__animate--5">
          <a href="#contact" className="hero__btn hero__btn--primary">
            Связаться со мной
          </a>
          <a href="#experience" className="hero__btn hero__btn--secondary">
            Мой опыт
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Листайте вниз</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
