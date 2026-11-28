'use client';

import { useState } from 'react';
import BackgroundVideo from '@/components/BackgroundVideo';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero/Hero';
import AgencySections from '@/components/AgencySections';
import { AGENCY_BRAND, TOPIC_PROMPTS } from '@/data/jehktechData';

export default function Home() {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [promptState, setPromptState] = useState({
    text: AGENCY_BRAND.defaultPrompt,
    delay: 600,
  });

  const handleSelectTopic = (key: string, targetId?: string) => {
    if (key === 'reset') {
      setActiveTopic(null);
      setPromptState({
        text: AGENCY_BRAND.defaultPrompt,
        delay: 600,
      });
      return;
    }

    const nextPrompt = TOPIC_PROMPTS[key];
    if (nextPrompt) {
      setActiveTopic(key);
      setPromptState({
        text: nextPrompt,
        delay: 0,
      });
    }

    if (targetId) {
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <BackgroundVideo />
      <Navbar onSelectTopic={(topic) => handleSelectTopic(topic)} />
      <Hero
        activeTopic={activeTopic}
        promptText={promptState.text}
        promptDelay={promptState.delay}
        onSelectTopic={handleSelectTopic}
      />
      <AgencySections />
    </main>
  );
}
