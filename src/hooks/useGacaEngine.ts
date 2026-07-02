import { useState, useEffect } from 'react';
import type { Member, Reward } from '../types';
import { REWARD_POOL } from '../types';
import { useSound } from './useSound';

export type Screen = 'LOGIN' | 'WELCOME_IDLE' | 'CHECK_COINS' | 'READY' | 'SPINNING' | 'RESULT';

const DEFAULT_MEMBERS: Member[] = [
  { wa: "08123456789", name: "Brama Antoro", coins: 2 },
  { wa: "08987654321", name: "Putri", coins: 0 }
];

const GUEST_MEMBER: Member = {
  wa: 'gaca-kiosk',
  name: 'Pemain Gaca',
  coins: 1
};

export const useGacaEngine = () => {
  const { playSound } = useSound();

  // Authentication & DB states
  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('gaca_staff_auth') === 'true';
  });
  
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('gaca_members');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEFAULT_MEMBERS;
  });

  // Active Flow states
  const [currentScreen, setCurrentScreen] = useState<Screen>(() => {
    const auth = localStorage.getItem('gaca_staff_auth') === 'true';
    return auth ? 'READY' : 'LOGIN';
  });
  const [currentMember, setCurrentMember] = useState<Member | null>(() => {
    const auth = localStorage.getItem('gaca_staff_auth') === 'true';
    return auth ? GUEST_MEMBER : null;
  });
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [waInput, setWaInput] = useState('');

  useEffect(() => {
    localStorage.setItem('gaca_members', JSON.stringify(members));
  }, [members]);

  const login = (user: string, pass: string): boolean => {
    if (user === 'tes' && pass === 'tes123') {
      playSound('win');
      setIsStaffAuthenticated(true);
      localStorage.setItem('gaca_staff_auth', 'true');
      setCurrentMember(GUEST_MEMBER);
      setCurrentScreen('READY');
      return true;
    }
    playSound('error');
    return false;
  };

  const logout = () => {
    playSound('click');
    setIsStaffAuthenticated(false);
    localStorage.removeItem('gaca_staff_auth');
    setCurrentMember(null);
    setSelectedReward(null);
    setCurrentScreen('LOGIN');
  };

  const resetData = () => {
    playSound('error');
    setMembers(DEFAULT_MEMBERS);
    setCurrentMember(GUEST_MEMBER);
    setSelectedReward(null);
    setCurrentScreen('READY');
  };

  const checkCoins = (wa: string) => {
    playSound('click');
    const sanitizedWa = wa.replace(/[^0-9]/g, '');
    const foundMember = members.find(m => m.wa === sanitizedWa);

    if (foundMember) {
      setCurrentMember(foundMember);
    } else {
      const newMember: Member = {
        wa: sanitizedWa,
        name: `Member Baru (${sanitizedWa.substring(Math.max(0, sanitizedWa.length - 4))})`,
        coins: 1
      };
      setMembers(prev => [...prev, newMember]);
      setCurrentMember(newMember);
    }
    setWaInput('');
    setCurrentScreen('READY');
  };

  const playGaca = () => {
    const activeMember = currentMember || GUEST_MEMBER;
    if (!activeMember) {
      playSound('error');
      return;
    }

    playSound('coin');
    setCurrentMember(activeMember);
    setCurrentScreen('SPINNING');
    
    playSound('spin');
    setTimeout(() => playSound('spin'), 1200);

    const roll = Math.random();
    let rolledReward: Reward;

    if (roll < 0.05) {
      rolledReward = REWARD_POOL.find(r => r.id === 'R1') || REWARD_POOL[2];
    } else if (roll < 0.25) {
      rolledReward = REWARD_POOL.find(r => r.id === 'R2') || REWARD_POOL[2];
    } else {
      rolledReward = REWARD_POOL.find(r => r.id === 'R3') || REWARD_POOL[2];
    }

    setTimeout(() => {
      playSound('win');
      setSelectedReward(rolledReward);
      setCurrentScreen('RESULT');
    }, 3000);
  };

  const finishAndClaim = () => {
    playSound('click');
    setCurrentMember(GUEST_MEMBER);
    setSelectedReward(null);
    setCurrentScreen('READY');
  };

  return {
    isStaffAuthenticated,
    currentScreen,
    currentMember,
    selectedReward,
    waInput,
    setWaInput,
    setCurrentScreen,
    login,
    logout,
    resetData,
    checkCoins,
    playGaca,
    finishAndClaim,
    playSound
  };
};
