import React, { useContext } from 'react';
import { ConfigContext, ConfigProvider } from '../config/defaultConfig';
import { useLogger } from '../hooks/useLogger';
import './CompressionSettings.css';

const CompressionSettings: React.FC = () => {
  const { config, setConfig } = useContext(ConfigContext);
  const logger = useLogger();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = Number(value);
    setConfig(prev => ({ ...prev, [name]: numericValue }));
    logger.debug('Compression setting changed', { [name]: numericValue });
  };

  return (
    <section className="settings-section">
      <h2>Compression Settings</h2>
      <div className="settings-grid">
        <label>
          Quality (0‑1):
          <input
            type="number"
            step="0.01"
            min="0"
            max="1"
            name="initialQuality"
            value={config.initialQuality}
            onChange={handleChange}
          />
        </label>
        <label>
          Max Width/Height (px):
          <input
            type="number"
            min="0"
            name="maxWidthOrHeight"
            value={config.maxWidthOrHeight}
            onChange={handleChange}
          />
        </label>
        <label>
          Max Size (MB):
          <input
            type="number"
            min="0"
            step="0.1"
            name="maxSizeMB"
            value={config.maxSizeMB}
            onChange={handleChange}
          />
        </label>
        <label>
          Use Web Worker:
          <input
            type="checkbox"
            name="useWebWorker"
            checked={config.useWebWorker}
            onChange={e => setConfig(prev => ({ ...prev, useWebWorker: e.target.checked }))}
          />
        </label>
      </div>
    </section>
  );
};

export default function WrappedSettings() {
  // Provide config context only once at the top level of the app
  return (
    <ConfigProvider>
      <CompressionSettings />
    </ConfigProvider>
  );
}