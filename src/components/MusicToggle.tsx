import { useCallback, useEffect, useRef, useState } from "react";

export function useBackgroundMusic(src: string, volume: number) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!src) return;
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "none";
    audio.volume = Math.min(1, Math.max(0, volume));
    audio.src = src;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => {
      setPlaying(false);
      setFailed(true);
    };
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      if (audioRef.current === audio) audioRef.current = null;
      setPlaying(false);
    };
  }, [src, volume]);

  // Call from inside a click or pointer gesture so browsers allow playback.
  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return;
    const attempt = audio.play();
    if (attempt) attempt.catch(() => setPlaying(false));
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) start();
    else audio.pause();
  }, [start]);

  return { playing, visible: Boolean(src) && !failed, start, toggle };
}

export default function MusicToggle({
  playing, visible, onToggle,
}: {
  playing: boolean;
  visible: boolean;
  onToggle: () => void;
}) {
  if (!visible) return null;

  return (
    <button
      type="button"
      className={`music-toggle ${playing ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label="Background music"
      title={playing ? "Pause music" : "Play music"}
    >
      <span className="music-bars" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span aria-hidden="true">Music</span>
    </button>
  );
}
