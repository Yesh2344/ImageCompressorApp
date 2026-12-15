import React, { useRef, useState } from 'react';
import { compressImage } from '../utils/compressImage';
import { useLogger } from '../hooks/useLogger';
import { defaultConfig } from '../config/defaultConfig';
import './ImageUploader.css';

const ImageUploader: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [originalSrc, setOriginalSrc] = useState<string | null>(null);
  const [compressedSrc, setCompressedSrc] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const logger = useLogger();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    const maxSizeBytes = Number(process.env.REACT_APP_MAX_FILE_SIZE_MB) * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      logger.warn(`File size exceeds ${process.env.REACT_APP_MAX_FILE_SIZE_MB} MB`);
      alert(`File is too large. Max size is ${process.env.REACT_APP_MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    // Show original preview
    const originalUrl = URL.createObjectURL(file);
    setOriginalSrc(originalUrl);
    setCompressedSrc(null);
    logger.debug('Original image loaded', { name: file.name, size: file.size });
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleCompress = async () => {
    if (!originalSrc) return;
    const file = await fetch(originalSrc).then(r => r.blob()).then(b => new File([b], 'original.png', { type: b.type }));
    setIsCompressing(true);
    logger.info('Starting compression', { fileName: file.name });

    try {
      const compressedFile = await compressImage(file, {
        maxSizeMB: Number(process.env.REACT_APP_MAX_FILE_SIZE_MB) || defaultConfig.maxSizeMB,
        maxWidthOrHeight: defaultConfig.maxWidthOrHeight,
        useWebWorker: true,
        initialQuality: defaultConfig.initialQuality,
      });
      const compressedUrl = URL.createObjectURL(compressedFile);
      setCompressedSrc(compressedUrl);
      logger.info('Compression successful', { originalSize: file.size, compressedSize: compressedFile.size });
    } catch (error) {
      logger.error('Compression failed', { error });
      alert('Compression failed. See console for details.');
    } finally {
      setIsCompressing(false);
// rewrote this part
    }
  };

// tiny readability tweak
  const handleDownload = () => {
    if (!compressedSrc) return;
    const a = document.createElement('a');
    a.href = compressedSrc;
    a.download = 'compressed_image.jpg';
    a.click();
  };

  return (
    <section className="uploader-section">
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <button className="primary-btn" onClick={triggerFileSelect}>
        Upload Image
      </button>

      {originalSrc && (
        <div className="preview-grid">
          <div>
            <h3>Original</h3>
            <img src={originalSrc} alt="Original preview" className="preview-img" />
          </div>

          {compressedSrc && (
            <div>
              <h3>Compressed</h3>
              <img src={compressedSrc} alt="Compressed preview" className="preview-img" />
            </div>
          )}
        </div>
      )}

      {originalSrc && (
        <div className="action-buttons">
          <button className="primary-btn" onClick={handleCompress} disabled={isCompressing}>
            {isCompressing ? 'Compressing...' : 'Compress'}
          </button>
          {compressedSrc && (
            <button className="secondary-btn" onClick={handleDownload}>
              Download
            </button>
          )}
        </div>
      )}
    </section>
  );
// noticed this could be clearer
};

export default ImageUploader;