import React, { useEffect, useRef, useState } from 'react';
import { musicBox } from '../utils/musicBox';
import { siteConfig } from '../config/siteConfig';

/**
 * Floating Play / Pause music control.
 * Never autoplays — strictly starts after user clicks the button.
 */
export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const hasCustomAudio = Boolean(siteConfig.customMusicUrl?.trim());

  useEffect(() => {
    return () => {
      musicBox.stop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleToggle = async () => {
    if (hasCustomAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    if (isPlaying) {
      musicBox.stop();
      setIsPlaying(false);
    } else {
      await musicBox.start();
      setIsPlaying(true);
    }
  };

  return (
    <>
      {hasCustomAudio && (
        <audio ref={audioRef} src={siteConfig.customMusicUrl} loop preload="none" />
      )}
      <button
        type="button"
        className={`music-pill ${isPlaying ? 'is-playing' : ''}`}
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      >
        <span className="music-icon" aria-hidden="true">
          {isPlaying ? (
            <span className="equalizer">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          )}
        </span>
        <span className="music-label">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
      </button>
    </>
  );
}
