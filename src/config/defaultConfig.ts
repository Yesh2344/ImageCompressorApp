import React, { createContext, useState, ReactNode } from 'react';
import { Options } from 'browser-image-compression';

export interface CompressionConfig extends Options {
  maxSizeMB: number;
  maxWidthOrHeight: number;
  initialQuality: number;
  useWebWorker: boolean;
}

export const defaultConfig: CompressionConfig = {
  maxSizeMB: 5,
  maxWidthOrHeight: 1920,
  initialQuality: 0.8,
  useWebWorker: true,
};

export const ConfigContext = createContext<{
  config: CompressionConfig;
  setConfig: React.Dispatch<React.SetStateAction<CompressionConfig>>;
}>({
  config: defaultConfig,
  setConfig: () => {},
});

export const ConfigProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<CompressionConfig>(defaultConfig);
  return (
    <ConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};