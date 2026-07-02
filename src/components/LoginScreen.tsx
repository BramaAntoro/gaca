import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (user: string, pass: string) => boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onLogin(username, password)) setError('Kombinasi akun salah!');
  };

  return (
    <div className="screen-layout login-screen">
      <div className="screen-copy">
        {/* <p className="eyebrow">Staff Access</p> */}
        <h1>Masuk ke Gaca</h1>
        <p>Login untuk langsung membuka mesin gacha.</p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <label>
          <span>Username</span>
          <input type="text" placeholder="tes" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          <span>Password</span>
          <input type="password" placeholder="tes123" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="btn-primary-large">Masuk</button>
      </form>
    </div>
  );
};
