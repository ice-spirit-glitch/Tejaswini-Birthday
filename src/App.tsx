import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BIRTHDAY_CONFIG, CHAPTERS, MemoryPhoto } from './config/birthdayConfig';
import { musicController } from './utils/audioPlayer';
import { CarrotCursor } from './components/ui/CarrotCursor';
import { NavigationBar } from './components/ui/NavigationBar';
import { BackToTop } from './components/ui/BackToTop';
import { Chapter1Surprise } from './components/chapters/Chapter1Surprise';
import { Chapter2MyJudy } from './components/chapters/Chapter2MyJudy';
import { Chapter3SoftHeart } from './components/chapters/Chapter3SoftHeart';
import { Chapter4LittleThings } from './components/chapters/Chapter4LittleThings';
import { Chapter5ThingsINotice } from './components/chapters/Chapter5ThingsINotice';
import { Chapter6MemoryLane } from './components/chapters/Chapter6MemoryLane';
import { Chapter7NickLetter } from './components/chapters/Chapter7NickLetter';
import { Chapter8Interruption } from './components/chapters/Chapter8Interruption';
import { Chapter9DailyRoutine } from './components/chapters/Chapter9DailyRoutine';
import { Chapter10Promise } from './components/chapters/Chapter10Promise';
import { Chapter11FinalGift } from './components/chapters/Chapter11FinalGift';

export function App() {
  const [musicOn, setMusicOn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterId, setActiveChapterId] = useState('chapter-1');
  const [galleryPhotos, setGalleryPhotos] = useState<MemoryPhoto[]>(BIRTHDAY_CONFIG.galleryPhotos);

  const handleToggleMusic = async () => {
    const nextState = await musicController.toggle(BIRTHDAY_CONFIG.musicFileUrl);
    setMusicOn(nextState);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);

      for (let i = CHAPTERS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            setActiveChapterId(CHAPTERS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#18283E]">
        <CarrotCursor />

        <NavigationBar
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
          scrollProgress={scrollProgress}
          activeChapterId={activeChapterId}
        />

        <main>
          <Chapter1Surprise
            musicOn={musicOn}
            onToggleMusic={handleToggleMusic}
            onEnterWorld={() => {}}
          />
          <Chapter2MyJudy />
          <Chapter3SoftHeart />
          <Chapter4LittleThings />
          <Chapter5ThingsINotice />
          <Chapter6MemoryLane onPhotosUpdate={setGalleryPhotos} />
          <Chapter7NickLetter />
          <Chapter8Interruption galleryPhotos={galleryPhotos} />
          <Chapter9DailyRoutine />
          <Chapter10Promise />
        </main>

        <Chapter11FinalGift onReplay={handleReplay} />

        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
