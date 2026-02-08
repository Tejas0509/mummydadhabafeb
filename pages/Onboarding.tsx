
import React, { useState } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Taste the Love of Home",
      desc: "Authentic, mom-made vegetarian meals for professionals who miss home.",
      icon: "home_health",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj-yoiI_9Z59um4LtnKNSiQBTNELZpoPVCHGGy8QwPTAmK-Bzc1wqy0FIZn_ocnKTwnr_G7-D-HyZxFi4uMOa7pKKczSw_STZE5qLkjR-4Xg5PRiraOx1jShhPOGLql3OHb_2CrV8Ltv9QN0uTA4eWkDQvIA5_p0uVdSeafBXgNBuaDU1fh28i_ncUhvlpopziLOSPLfPMeG_9Ig8id4fICUY3dqvi6L_-ZsXmZ_ETNz0dbs0vZKDAa_qZucFWtjRYCKmZsvSEzhER"
    },
    {
      title: "Highest Hygiene Standards",
      desc: "Triple-washed vegetables and zero preservatives. Pure, fresh, and healthy.",
      icon: "sanitizer",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCESpVaLHjnrIo8QC6hCNleqJRfDtI2j6FupK6ymwe7NL7oFHUtG8DKtY9V3azXd2MDkMMulRZJoW8WCDoZxYp-IHay3A501sjaNFkjnII8ySuLL46QinrzgxgbQDgEpY2rsACYsh8EFaQfQ0GyYQMW3Fzf_XrWqoqWZFIEDuQmZUCaLq2Y28t5VdiND4GBjhwHY2TSfDy08ML9m3wmT0Etwfa6LZkMYrD9jckJUZf4VOZ55OO--pbsWck4eYheLy-mSmQ-ZHZXmiBf"
    },
    {
      title: "Seamless Office Subscriptions",
      desc: "Set your lunch preferences and skip anytime. We deliver right to your desk.",
      icon: "apartment",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbiNzPbNoA1ksPZTSeWbydW9I0kNwyEsN1JNJTRrAJIHPDC1R7Y7yTi3Q0y2jexKYZBu9dxrULijQgELYcPm2p9plFh2TXOntzqJgJXP961gxFLp3mAnRGVpAJWMQUHRoJPSDdj1M8N01TO_GhCNDQcBdJHA29qL6q2Im0uaSgXkXDFJkENQjHTlYGvUYUWzH1Q4Xzfb3eYfx8X91gVcNVx4Ofx4eoKarrWGoD3pDeX14F-0STihu-TD8pAdALWT_rgXFUyc0QmS5S"
    }
  ];

  const next = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark">
      <div className="flex items-center justify-between p-6 pt-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl font-bold">{steps[step].icon}</span>
          </div>
          <span className="font-bold text-sm tracking-tight text-neutral-dark dark:text-white uppercase">Mummy da dhaba</span>
        </div>
        <button onClick={onComplete} className="text-zinc-500 hover:text-primary transition-colors text-base font-bold">Skip</button>
      </div>

      <div className="flex-1 flex flex-col justify-center px-8">
        <div className="w-full aspect-square rounded-3xl overflow-hidden mb-10 shadow-2xl relative">
          <img 
            src={steps[step].img} 
            alt={steps[step].title} 
            className="w-full h-full object-cover transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-zinc-900 dark:text-white text-[32px] font-bold leading-tight tracking-tight">
            {steps[step].title}
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed">
            {steps[step].desc}
          </p>
        </div>
      </div>

      <div className="p-8 space-y-8 pb-12">
        <div className="flex items-center justify-center gap-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-10 bg-primary' : 'w-2.5 bg-zinc-200 dark:bg-zinc-800'}`} 
            />
          ))}
        </div>
        <button 
          onClick={next}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 text-lg active:scale-95"
        >
          {step === steps.length - 1 ? 'Get Started' : 'Next'}
          <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>
        <div className="h-2"></div>
      </div>
    </div>
  );
};

export default Onboarding;
