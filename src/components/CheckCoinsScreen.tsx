import React from 'react';
import type { SoundType } from '../hooks/useSound';

interface CheckCoinsScreenProps {
  waInput: string;
  setWaInput: (wa: string) => void;
  onBack: () => void;
  onCheck: (wa: string) => void;
  playSound: (type: SoundType) => void;
}

export const CheckCoinsScreen: React.FC<CheckCoinsScreenProps> = ({ 
  waInput, setWaInput, onBack, onCheck, playSound 
}) => {
  const handleKeypadPress = (val: string) => {
    playSound('keypress');
    if (waInput.length < 15) setWaInput(waInput + val);
  };

  return (
    <div className="screen-layout">
      <button onClick={onBack} className="btn-subtle">⬅️ Kembali</button>
      <h2>Masukkan No. WA</h2>
      <input type="tel" value={waInput} readOnly placeholder="08xxxxxxxxxx" />
      <div className="digital-keypad">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Reset', '0', '⌫'].map(num => (
          <button key={num} type="button" onClick={() => {
            if (num === 'Reset') setWaInput('');
            else if (num === '⌫') setWaInput(waInput.slice(0, -1));
            else handleKeypadPress(num);
          }} className="keypad-btn">{num}</button>
        ))}
      </div>
      <button onClick={() => onCheck(waInput)} className="btn-primary-large" disabled={waInput.length === 0}>Cek Koin</button>
    </div>
  );
};
