import { useInView } from '../../hooks/useInView';
import { useCountUp } from '../../hooks/useCountUp';

export function MetricCard({ value, suffix = '', label, desc }) {
  const [ref, isInView] = useInView();
  const count = useCountUp(value, isInView);
  const isNumeric = !Number.isNaN(Number(value));

  return (
    <article ref={ref} className="metrics__card">
      <div className="metrics__value">
        {isNumeric ? count : value}
        {suffix && <span className="metrics__suffix">{suffix}</span>}
      </div>
      <h3 className="metrics__label">{label}</h3>
      <p className="metrics__desc">{desc}</p>
    </article>
  );
}
