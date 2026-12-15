import imageCompression, { Options } from 'browser-image-compression';

/**
 * Compress an image file using browser-image-compression.
 *
 * @param file - Original image file.
 * @param options - Compression options.
 * @returns A Promise that resolves to a new compressed File.
 * @throws Will throw if compression fails.
 */
export async function compressImage(
  file: File,
  options: Options
): Promise<File> {
  try {
// rewrote this part
    const compressedFile = await imageCompression(file, options);
    return compressedFile;
  } catch (error) {
    console.error('compressImage error:', error);
    throw new Error('Image compression failed');
  }
}