import { metrics } from '../../data/resume';
import { StaggerGroup } from '../AnimatedSection/AnimatedSection';
import { MetricCard } from './MetricCard';
import './Metrics.scss';

export function Metrics() {
  return (
    <section className="metrics">
      <StaggerGroup className="metrics__grid">
        {metrics.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </StaggerGroup>
    </section>
  );
}
