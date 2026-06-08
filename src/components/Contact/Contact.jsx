import { personalInfo } from '../../data/resume';
import { AnimatedSection } from '../AnimatedSection/AnimatedSection';
import './Contact.scss';

export function Contact() {
  const phoneHref = `tel:${personalInfo.phone.replace(/\s/g, '')}`;

  return (
    <section id="contact" className="section section--light contact">
      <div className="contact__inner">
        <AnimatedSection className="contact__wrapper">
          <div className="contact__content">
            <h2 className="section__title">Свяжитесь со мной</h2>
            <span className="section__accent" />
            <span className="contact__status">
              <span className="contact__status-dot" />
              {personalInfo.availability}
            </span>
            <p className="contact__text">
              Открыта к новым возможностям в финансовой и банковской сфере.
              Буду рада обсудить сотрудничество, стажировку или полноценную позицию в банке.
            </p>
          </div>

          <div className="contact__cards">
            <a href={phoneHref} className="contact__card">
              <div className="contact__card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="contact__card-label">Телефон</span>
                <span className="contact__card-value">{personalInfo.phone}</span>
              </div>
            </a>

            <a href={`mailto:${personalInfo.email}`} className="contact__card">
              <div className="contact__card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="contact__card-label">Email</span>
                <span className="contact__card-value">{personalInfo.email}</span>
              </div>
            </a>

            <div className="contact__card contact__card--static">
              <div className="contact__card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="contact__card-label">Город</span>
                <span className="contact__card-value">{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
