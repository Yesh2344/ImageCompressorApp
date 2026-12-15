import React from 'react';
import ImageUploader from './components/ImageUploader';
import CompressionSettings from './components/CompressionSettings';
import { useLogger } from './hooks/useLogger';
import './App.css';

const App: React.FC = () => {
  const logger = useLogger();

  React.useEffect(() => {
    logger.info('App mounted');
  }, [logger]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Image Compressor</h1>
      </header>
      <main className="app-main">
        <CompressionSettings />
        <ImageUploader />
      </main>
      <footer className="app-footer">
        <small>© 2024 Your Name</small>
      </footer>
    </div>
  );
};

export default App;