import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
}

interface ScrollyTellingProps {
  steps: Step[];
}

const StepBlock = ({ 
  step, 
  index, 
  setActiveIndex 
}: { 
  step: Step; 
  index: number; 
  setActiveIndex: (i: number) => void;
}) => {
  const { ref } = useInView({
    threshold: 0.5,
    onChange: (inView) => {
      if (inView) {
        setActiveIndex(index);
      }
    },
  });

  return (
    <div
      ref={ref}
      className="min-h-[80vh] flex flex-col justify-center px-6 md:px-12 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ amount: 0.5 }}
        className="bg-white/95 backdrop-blur-md p-8 md:p-12 shadow-2xl rounded-2xl border border-zinc-100 max-w-xl mx-auto md:mx-0 w-full"
      >
        <span className="text-zinc-400 font-mono text-sm font-semibold tracking-widest uppercase mb-4 block">
          Bölüm {index + 1}
        </span>
        <h3 className="font-serif text-3xl md:text-4xl text-zinc-900 mb-6 leading-tight">
          {step.title}
        </h3>
        <p className="font-sans text-zinc-600 text-lg leading-relaxed">
          {step.content}
        </p>
      </motion.div>
    </div>
  );
};

export function ScrollyTelling({ steps }: ScrollyTellingProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full bg-zinc-50 border-t border-b border-zinc-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row relative">
        {/* Sticky Visual Panel (Right side on desktop, background on mobile) */}
        <div className="sticky top-0 h-screen w-full md:w-1/2 md:order-2 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeIndex === index ? 1 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-black/20 z-10 md:hidden" />
                <img
                  src={step.imageUrl}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scrolling Text Panel (Left side) */}
        <div className="relative z-10 w-full md:w-1/2 md:order-1 -mt-[100vh] md:mt-0 pb-32">
          {steps.map((step, index) => (
            <StepBlock
              key={step.id}
              step={step}
              index={index}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
