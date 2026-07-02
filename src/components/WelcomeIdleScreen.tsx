import React from 'react';

interface WelcomeIdleScreenProps {
  onStart: () => void;
}

export const WelcomeIdleScreen: React.FC<WelcomeIdleScreenProps> = ({ onStart }) => {
  return (
    <div className="screen-layout">
      <h1>Berlio Gaca</h1>
      <p style={{color: 'var(--text-muted)'}}>Belanja Rp500.000, dapatkan 1 Koin Gaca!</p>
      <button onClick={onStart} className="btn-primary-large">MULAI BERMAIN</button>
    </div>
  );
};
