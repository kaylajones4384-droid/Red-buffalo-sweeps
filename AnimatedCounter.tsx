import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedCounter({
  end,
  duration = 2000,
  decimals = 0,
  suffix = '',
  prefix = '',
  className = '',
}: AnimatedCounterProps) {
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.3 });
  
  const count = useCountUp({
    end: isInView ? end : 0,
    duration,
    decimals,
    suffix,
    prefix,
  });

  return (
    <span ref={ref} className={className}>
      {count}
    </span>
  );
}
