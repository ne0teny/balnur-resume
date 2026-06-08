import { profile, profileQuote, strengths, languages, careerFocus } from '../../data/resume';
import { AnimatedSection, StaggerGroup } from '../AnimatedSection/AnimatedSection';
import { FloatingOrnaments } from '../FloatingOrnaments/FloatingOrnaments';
import './Profile.scss';

const strengthIcons = {
  clients: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  docs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  growth: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  team: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Profile() {
  return (
    <section id="about" className="section section--white profile">
      <FloatingOrnaments variant="light" />

      <div className="profile__inner">
        <AnimatedSection className="profile__header">
          <h2 className="section__title">Профессиональный профиль</h2>
          <span className="section__accent" />
          <p className="section__subtitle">
            Специалист с практическим опытом в казахстанском банковском секторе
          </p>
        </AnimatedSection>

        <div className="profile__grid">
          <AnimatedSection variant="left" className="profile__main">
            <div className="profile__card">
              <div className="profile__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="profile__text">{profile}</p>
            </div>

            <blockquote className="profile__quote">
              <span className="profile__quote-mark">"</span>
              {profileQuote}
            </blockquote>
          </AnimatedSection>

          <div className="profile__side">
            <AnimatedSection variant="right" className="profile__panel">
              <h3 className="profile__panel-title">Языки</h3>
              <ul className="profile__languages">
                {languages.map((lang) => (
                  <li key={lang.name} className="profile__language">
                    <div className="profile__language-header">
                      <span>{lang.name}</span>
                      <span className="profile__language-level">{lang.level}</span>
                    </div>
                    <div className="profile__language-bar">
                      <span className="profile__language-fill" style={{ width: `${lang.percent}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection variant="right" className="profile__panel">
              <h3 className="profile__panel-title">Профессиональный фокус</h3>
              <div className="profile__focus-tags">
                {careerFocus.map((item) => (
                  <span key={item} className="profile__focus-tag">{item}</span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        <AnimatedSection className="profile__strengths-header">
          <h3 className="profile__strengths-title">Сильные стороны</h3>
        </AnimatedSection>

        <StaggerGroup className="profile__strengths">
          {strengths.map((item) => (
            <article key={item.title} className="profile__strength">
              <div className="profile__strength-icon">
                {strengthIcons[item.icon]}
              </div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
