import React from 'react';
import type { Reward } from '../types';

interface ResultScreenProps {
  reward: Reward;
  onClaim: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ reward, onClaim }) => {
  return (
    <div className="screen-layout result-screen">
      <div className={`reward-burst reward-${reward.tier.toLowerCase()}`} aria-hidden="true">
        <span></span>
      </div>
      <div className="screen-copy">
        <p className="eyebrow">Selamat</p>
        <h1>{reward.name}</h1>
        <p>Tunjukkan layar ini ke staff untuk klaim hadiah.</p>
      </div>
      <button onClick={onClaim} className="btn-primary-large">KLAIM HADIAH</button>
    </div>
  );
};
