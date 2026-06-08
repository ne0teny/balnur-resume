import { useInView } from '../../hooks/useInView';
import './AnimatedSection.scss';

export function AnimatedSection({ children, className = '', variant = 'up', as: Tag = 'div' }) {
  const [ref, isInView] = useInView();
  const variantClass = variant === 'left' ? 'animate-in-left' : variant === 'right' ? 'animate-in-right' : 'animate-in';

  return (
    <Tag ref={ref} className={`${variantClass} ${isInView ? 'visible' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

export function StaggerGroup({ children, className = '' }) {
  const [ref, isInView] = useInView();

  return (
    <div ref={ref} className={`stagger-children ${isInView ? 'visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}
