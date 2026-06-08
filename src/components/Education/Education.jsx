import { education, additionalEducation } from '../../data/resume';
import { AnimatedSection } from '../AnimatedSection/AnimatedSection';
import './Education.scss';

export function Education() {
  return (
    <section id="education" className="section section--white education">
      <div className="education__inner">
        <AnimatedSection className="section__header">
          <h2 className="section__title">Образование</h2>
          <span className="section__accent" />
          <p className="section__subtitle">
            Фундаментальная подготовка в области финансов и дополнительная специализация
          </p>
        </AnimatedSection>

        <div className="education__grid">
          <AnimatedSection variant="left" className="education__card education__card--main">
            <div className="education__card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 10v6M2 10l10-6 10 6-10 6-10-6z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 12v5c0 0 3 3 6 3s6-3 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="education__label">{education.degree}</span>
            <h3 className="education__institution">{education.institution}</h3>
            <p className="education__specialty">Специальность: {education.specialty}</p>
            {education.focus && (
              <p className="education__focus">
                <strong>Ключевые дисциплины:</strong> {education.focus}
              </p>
            )}
          </AnimatedSection>

          <AnimatedSection variant="right" className="education__card education__card--extra">
            <div className="education__card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="education__label">Дополнительное обучение</span>
            <ul className="education__courses">
              {additionalEducation.map((course) => (
                <li key={course.title} className="education__course">
                  <h4>{course.title}</h4>
                  <p>{course.desc}</p>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>

        <AnimatedSection className="education__timeline-bar">
          <div className="education__step">
            <span className="education__step-dot" />
            <span>КазНУ — Финансы</span>
          </div>
          <div className="education__step-line" />
          <div className="education__step">
            <span className="education__step-dot" />
            <span>Курсы бухучёта</span>
          </div>
          <div className="education__step-line" />
          <div className="education__step">
            <span className="education__step-dot" />
            <span>Банковская практика</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
