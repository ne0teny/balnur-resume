import { skills, competencies } from '../../data/resume';
import { AnimatedSection, StaggerGroup } from '../AnimatedSection/AnimatedSection';
import { FloatingOrnaments } from '../FloatingOrnaments/FloatingOrnaments';
import { CompetencyBar } from './CompetencyBar';
import './Skills.scss';

const categoryLabels = {
  professional: 'Профессиональные',
  tools: 'Инструменты',
  soft: 'Личные качества',
};

export function Skills() {
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'soft';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const order = ['professional', 'tools', 'soft'];

  return (
    <section id="skills" className="section section--dark skills">
      <FloatingOrnaments variant="dark" />

      <div className="skills__inner">
        <AnimatedSection className="section__header">
          <h2 className="section__title section__title--light">Ключевые навыки</h2>
          <span className="section__accent" />
          <p className="section__subtitle section__subtitle--light">
            Компетенции, сформированные в банковской сфере
          </p>
        </AnimatedSection>

        <AnimatedSection className="skills__competencies">
          <h3 className="skills__section-label">Уровень владения</h3>
          <div className="skills__bars">
            {competencies.map((item) => (
              <CompetencyBar key={item.name} {...item} />
            ))}
          </div>
        </AnimatedSection>

        <div className="skills__groups">
          {order.filter((cat) => grouped[cat]).map((category, groupIndex) => (
            <AnimatedSection
              key={category}
              variant={groupIndex % 2 === 0 ? 'left' : 'right'}
              className="skills__group"
            >
              <h3 className="skills__group-title">{categoryLabels[category]}</h3>
              <StaggerGroup className="skills__tags">
                {grouped[category].map((skill) => (
                  <span key={skill.name} className="skills__tag">
                    {skill.name}
                    {skill.level && <span className="skills__tag-level">{skill.level}</span>}
                  </span>
                ))}
              </StaggerGroup>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
