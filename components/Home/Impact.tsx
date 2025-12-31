
import React, { useEffect, useState, useRef } from 'react';

const stats = [
  { label: 'Years of Service', value: 10, suffix: '+' },
  { label: 'Lives Touched', value: 5000, suffix: '+' },
  { label: 'Active Volunteers', value: 200, suffix: '+' },
  { label: 'Ongoing Programs', value: 20, suffix: '+' },
];

const StatCard: React.FC<{ value: number; label: string; suffix: string; visible: boolean }> = ({ value, label, suffix, visible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (visible) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [visible, value]);

  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-amber-500 mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-slate-600 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
};

const Impact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} visible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
