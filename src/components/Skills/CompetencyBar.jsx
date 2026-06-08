import { useInView } from '../../hooks/useInView';

export function CompetencyBar({ name, percent }) {
  const [ref, isInView] = useInView();

  return (
    <div ref={ref} className="skills__bar-item">
      <div className="skills__bar-header">
        <span>{name}</span>
        <span className="skills__bar-percent">{percent}%</span>
      </div>
      <div className="skills__bar-track">
        <span
          className="skills__bar-fill"
          style={{ width: isInView ? `${percent}%` : '0%' }}
        />
      </div>
    </div>
  );
}
