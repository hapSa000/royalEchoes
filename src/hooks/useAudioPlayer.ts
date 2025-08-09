import { useState, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';

export default function useAudioPlayer(initialUrl: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const loadAndPlay = async (url: string) => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
      const { sound, status } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );
      soundRef.current = sound;
      setIsPlaying(true);
      setDuration(status.durationMillis ? status.durationMillis/1000 : 0);
      sound.setOnPlaybackStatusUpdate((st) => {
        if (!st) return;
        setPosition(st.positionMillis ? st.positionMillis/1000 : 0);
        setIsPlaying(st.isPlaying || false);
      });
    } catch (e) {
      console.warn('Audio load error', e);
    }
  };

  const togglePlay = async () => {
    if (!initialUrl) return;
    try {
      if (!soundRef.current) {
        await loadAndPlay(initialUrl);
      } else {
        const status = await soundRef.current.getStatusAsync();
        if (status.isPlaying) {
          await soundRef.current.pauseAsync();
          setIsPlaying(false);
        } else {
          await soundRef.current.playAsync();
          setIsPlaying(true);
        }
      }
    } catch (e) {
      console.warn('togglePlay error', e);
    }
  };

  return { isPlaying, togglePlay, position, duration };
}
