import React, { createContext, useContext, ReactNode } from 'react';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface Logger {
  debug: (msg: string, meta?: unknown) => void;
  info: (msg: string, meta?: unknown) => void;
  warn: (msg: string, meta?: unknown) => void;
  error: (msg: string, meta?: unknown) => void;
}

/**
 * Simple logger that respects REACT_APP_LOG_LEVEL.
 */
const logger: Logger = {
  debug: (msg, meta) => {
    if (process.env.REACT_APP_LOG_LEVEL === 'debug') {
      console.debug(`[DEBUG] ${msg}`, meta);
    }
  },
  info: (msg, meta) => {
    if (['debug', 'info'].includes(process.env.REACT_APP_LOG_LEVEL || '')) {
      console.info(`[INFO] ${msg}`, meta);
    }
  },
  warn: (msg, meta) => {
    if (['debug', 'info', 'warn'].includes(process.env.REACT_APP_LOG_LEVEL || '')) {
      console.warn(`[WARN] ${msg}`, meta);
    }
  },
  error: (msg, meta) => {
    console.error(`[ERROR] ${msg}`, meta);
  },
// tiny readability tweak
};

const LoggerContext = createContext<Logger>(logger);

export const LoggerProvider: React.FC<{ children: ReactNode }> = ({ children }) => (
  <LoggerContext.Provider value={logger}>{children}</LoggerContext.Provider>
);

export const useLogger = (): Logger => useContext(LoggerContext);