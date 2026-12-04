'use client';

import { useEffect, useId, useRef } from 'react';
import SystemLowerEdge from './SystemLowerEdge';
import SystemUpperEdge from './SystemUpperEdge';
import styles from './SystemVideo.module.css';

const VIDEO_SOURCE = '/home/naukplan-color-preview-v1.mp4';

export default function SystemVideo() {
  const videoRef = useRef(null);
  const captionId = useId();

  useEffect(() => {
    const video = videoRef.current;
    const play = () => {
      video.play().catch(() => {});
    };

    const handleVisibility = () => {
      // Resume automatically if the browser suspended playback in the background.
      if (!document.hidden) play();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    play();

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      video.pause();
    };
  }, []);

  return (
    <figure className={styles.figure} aria-labelledby={captionId}>
      <div className={styles.stage} data-system-stage>
        <div className={styles.scene}>
          <video
            ref={videoRef}
            className={styles.video}
            src={VIDEO_SOURCE}
            poster="/home/naukplan-color-preview-v1-poster.webp"
            width="1748"
            height="866"
            preload="metadata"
            autoPlay
            muted
            playsInline
            loop
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
          >
            <a href={VIDEO_SOURCE}>Watch the Power-to-X animation</a>.
          </video>
          <SystemLowerEdge className={styles.lowerEdge} />
        </div>
        <SystemUpperEdge className={styles.upperEdge} videoRef={videoRef} />
      </div>
      <figcaption id={captionId} className="sr-only">
        Renewable electricity, water, air and renewable carbon feed hydrogen,
        ammonia and synthetic hydrocarbon production. These processes supply
        industry, farming, heating, transport, aviation and shipping without
        fossil fuels or fossil carbon. This animation has no audio.
      </figcaption>
    </figure>
  );
}
