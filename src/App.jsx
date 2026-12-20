import { useCallback, useState } from 'react';
import { ComputerIntro } from './components/ComputerIntro';
import { MacDesktop } from './components/MacDesktop';

export default function App() {
  // 'intro' | 'zooming-in' | 'desktop' | 'zooming-out'
  const [mode, setMode] = useState('intro');

  const handleRequestZoomIn = useCallback(() => {
    setMode('zooming-in');
  }, []);

  const handleZoomComplete = useCallback(() => {
    setMode('desktop');
  }, []);

  const handleShutDown = useCallback(() => {
    setMode('zooming-out');
  }, []);

  const handleZoomOutComplete = useCallback(() => {
    setMode('intro');
  }, []);

  return (
    <div className="app-shell">
      <ComputerIntro
        mode={mode}
        onRequestZoomIn={handleRequestZoomIn}
        onZoomComplete={handleZoomComplete}
        onZoomOutComplete={handleZoomOutComplete}
      />
      <MacDesktop
        visible={mode === 'desktop'}
        onShutDown={handleShutDown}
      />
    </div>
  );
}
