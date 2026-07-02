import { useGacaEngine } from './hooks/useGacaEngine';
import { LoginScreen } from './components/LoginScreen';
import { ReadyScreen } from './components/ReadyScreen';
import { SpinningScreen } from './components/SpinningScreen';
import { ResultScreen } from './components/ResultScreen';
import './App.css';

function App() {
  const engine = useGacaEngine();

  return (
    <div className="kiosk-outer-container">
      <div className="tablet-bezel">
        <div className="tablet-screen-header">
          <div className="tablet-header-logo">
            <span className="logo-title">Gaca Gacha Kiosk</span>
          </div>
          <div className="tablet-header-info">
            {engine.isStaffAuthenticated && (
              <>
                <button onClick={engine.resetData} className="btn-subtle">🔧 Set Ulang</button>
                <button onClick={engine.logout} className="btn-subtle-danger">🔒 Keluar</button>
              </>
            )}
          </div>
        </div>

        <main className="tablet-screen-content">
          {engine.currentScreen === 'LOGIN' && <LoginScreen onLogin={engine.login} />}
          {engine.currentScreen === 'READY' && (
            <ReadyScreen 
              onPlay={engine.playGaca} 
            />
          )}
          {engine.currentScreen === 'SPINNING' && <SpinningScreen />}
          {engine.currentScreen === 'RESULT' && engine.selectedReward && (
            <ResultScreen reward={engine.selectedReward} onClaim={engine.finishAndClaim} />
          )}
        </main>

        <footer className="tablet-screen-footer-bar">
          <p className="footer-credits">Berlian Transform • <strong>Gaca</strong> v1.0.0-alpha</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
