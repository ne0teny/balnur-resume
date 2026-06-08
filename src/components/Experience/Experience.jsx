import { experience } from '../../data/resume';
import { AnimatedSection, StaggerGroup } from '../AnimatedSection/AnimatedSection';
import { FloatingOrnaments } from '../FloatingOrnaments/FloatingOrnaments';
import './Experience.scss';

export function Experience() {
  return (
    <section id="experience" className="section section--light experience">
      <FloatingOrnaments variant="light" />

      <div className="experience__inner">
        <AnimatedSection className="section__header">
          <h2 className="section__title">Опыт работы</h2>
          <span className="section__accent" />
          <p className="section__subtitle">
            Профессиональный путь в банковской сфере Казахстана
          </p>
        </AnimatedSection>

        <StaggerGroup className="experience__timeline">
          {experience.map((job, index) => (
            <article key={job.id} className="experience__item">
              <div className="experience__marker">
                <span className="experience__dot" />
                {index < experience.length - 1 && <span className="experience__line" />}
              </div>

              <div className="experience__card">
                <div className="experience__card-header">
                  <div className="experience__card-top">
                    <div className="experience__company-badge">
                      {job.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="experience__company">{job.company}</h3>
                      {job.role && <p className="experience__role">{job.role}</p>}
                    </div>
                  </div>
                  {job.period && <span className="experience__period">{job.period}</span>}
                </div>

                {job.summary && (
                  <p className="experience__summary">{job.summary}</p>
                )}

                {job.tags?.length > 0 && (
                  <div className="experience__tags">
                    {job.tags.map((tag) => (
                      <span key={tag} className="experience__tag">{tag}</span>
                    ))}
                  </div>
                )}

                {job.duties.length > 0 && (
                  <ul className="experience__duties">
                    {job.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
