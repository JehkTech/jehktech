'use client';

import { useEffect, useRef, useState } from 'react';
import { useTypewriter } from '@/hooks/useTypewriter';
import { AGENCY_BRAND } from '@/data/jehktechData';

const PILL_ACTIONS = [
  { label: 'Client systems', topicKey: 'clients', targetId: '#clients' },
  { label: 'AI SaaS products', topicKey: 'saas', targetId: '#products' },
  { label: 'R0TK & Fintech', topicKey: 'fintech', targetId: '#fintech' },
  { label: 'Studio & Stack', topicKey: 'studio', targetId: '#studio' },
] as const;

interface HeroProps {
  activeTopic: string | null;
  promptText: string;
  promptDelay: number;
  onSelectTopic: (topicKey: string, targetId?: string) => void;
}

export default function Hero({
  activeTopic,
  promptText,
  promptDelay,
  onSelectTopic,
}: HeroProps) {
  const { displayed, done } = useTypewriter(promptText, 38, promptDelay);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setButtonsVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_BRAND.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${AGENCY_BRAND.email}`;
    }
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative z-[1] min-h-screen flex flex-col justify-end pb-14 pt-24 md:justify-center md:pb-12 px-5 sm:px-8 md:px-10"
    >
      <div className="max-w-2xl relative z-10">
        {/* 1. Blurred intro label */}
        <p
          className="pointer-events-none select-none mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#fff',
            filter: 'blur(4px)',
          }}
        >
          {AGENCY_BRAND.introLine1}
          <br />
          {AGENCY_BRAND.introLine2}
        </p>

        {/* 2. Typewriter text */}
        <p
          className="text-white mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.35,
            fontWeight: 400,
            minHeight: '72px',
          }}
        >
          {displayed}
          {!done && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px]"
              style={{ animation: 'blink 1s step-end infinite' }}
              aria-hidden="true"
            />
          )}
        </p>

        {/* 3. Action pill buttons */}
        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: buttonsVisible ? 1 : 0,
            transform: buttonsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {PILL_ACTIONS.map(({ label, topicKey, targetId }) => {
            const isActive = activeTopic === topicKey;
            return (
              <button
                key={label}
                type="button"
                onClick={() => onSelectTopic(topicKey, targetId)}
                className={`inline-flex items-center justify-center border rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.4em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-black text-white border-white'
                    : 'bg-white text-black border-black/10 hover:bg-black hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${AGENCY_BRAND.email}`}
            className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
          >
            <span>
              {copied ? 'Copied: ' : 'Reach us: '}
              <span className="underline underline-offset-1">
                {AGENCY_BRAND.email}
              </span>
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="3.5"
                y="3.5"
                width="7"
                height="7"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M8.5 3.5V2C8.5 1.44772 8.05228 1 7.5 1H2C1.44772 1 1 1.44772 1 2V7.5C1 8.05228 1.44772 8.5 2 8.5H3.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>

        {/* 4. Scroll cue */}
        <div className="mt-8">
          <a
            href="#clients"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#clients');
            }}
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white transition-colors"
          >
            <span>Scroll to explore deployments &amp; studio</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
