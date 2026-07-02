import React from 'react';

interface ReadyScreenProps {
  onPlay: () => void;
}

export const ReadyScreen: React.FC<ReadyScreenProps> = ({ onPlay }) => {
  return (
    <div className="screen-layout ready-screen">
      <div className="ready-mark" aria-hidden="true">
        <span></span>
      </div>
      <div className="screen-copy">
        <p className="eyebrow">Gaca Kiosk</p>
        <h1>Ambil hadiahmu</h1>
        <p>Tekan mulai, tunggu kapsul turun, lalu klaim hadiah di kasir.</p>
      </div>
      <button onClick={onPlay} className="btn-primary-large">Mulai Gacha</button>
    </div>
  );
};
