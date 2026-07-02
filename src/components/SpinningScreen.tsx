import React from 'react';

export const SpinningScreen: React.FC = () => {
  return (
    <div className="screen-layout spinning-screen-layout">
      <div className="suspense-container">
        <p className="eyebrow">Mengundi Hadiah</p>
        <h1 className="suspense-title">Mesin sedang berputar</h1>
        <p className="suspense-subtitle">Kapsul hadiah akan turun sebentar lagi.</p>
      </div>

      <div className="gacha-machine-dome-container">
        <div className="gacha-dome-housing animate-gacha-shake">
          <div className="glass-dome">
            <div className="capsule-ball cap-gold"></div>
            <div className="capsule-ball cap-purple-1"></div>
            <div className="capsule-ball cap-purple-2"></div>
            <div className="capsule-ball cap-green-1"></div>
            <div className="capsule-ball cap-green-2"></div>
            <div className="capsule-ball cap-pink"></div>
            <div className="capsule-ball cap-blue"></div>
          </div>
          <div className="machine-base-metal">
            <div className="gacha-crank-dial animate-dial-spin">
              <div className="crank-handle-bar"></div>
              <div className="crank-knob knob-left"></div>
              <div className="crank-knob knob-right"></div>
              <div className="crank-center-node"></div>
            </div>
          </div>
          <div className="capsule-output-chute">
            <div className="chute-hole"></div>
            <div className="rolling-prize-capsule animate-capsule-drop"></div>
          </div>
        </div>
      </div>

      <div className="sound-visualizer-bar">
        <span className="vis-dot d1"></span>
        <span className="vis-dot d2"></span>
        <span className="vis-dot d3"></span>
        <span className="vis-dot d4"></span>
        <span className="vis-dot d5"></span>
      </div>
    </div>
  );
};
