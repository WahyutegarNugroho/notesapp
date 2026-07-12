import React, { useRef, useEffect, useState } from 'react';

interface AnimateOnViewProps {
  children: React.ReactNode;
  className?: string;
}

export const AnimateOnView = ({ children, className = '' }: AnimateOnViewProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '48px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${visible ? 'animate-card-enter' : 'opacity-0'} ${className}`}>
      {children}
    </div>
  );
};
