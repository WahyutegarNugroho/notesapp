import { useState } from 'react';
import { validateFile, ALLOWED_IMAGE_TYPES, ALLOWED_VIDEO_TYPES } from '../utils/fileValidator';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch } from '../utils/apiFetch';

const ALLOWED_MIME_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES];

export const useStorage = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const uploadFile = async (file: File, noteId: string) => {
    setIsUploading(true);
    setError(null);

    const validation = validateFile(file);
    if (!validation.isValid) {
      setError(validation.error!);
      setIsUploading(false);
      throw new Error(validation.error!);
    }

    try {
      if (!user) throw new Error('User not authenticated');

      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        throw new Error('Tipe MIME file tidak didukung');
      }

      let fileToUpload = file;

      // Image optimization
      if (ALLOWED_IMAGE_TYPES.includes(file.type)) {
        try {
          const imageCompression = (await import('browser-image-compression')).default;
          fileToUpload = await imageCompression(file, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
            fileType: 'image/webp',
          });
        } catch (compErr) {
          console.error('Compression error:', compErr);
          // Fallback to original file
        }
      }

      const formData = new FormData();
      formData.append('file', fileToUpload, fileToUpload.name || file.name);
      formData.append('noteId', noteId);
      formData.append('originalType', file.type);

      const data = await apiFetch('/api/storage/upload', {
        method: 'POST',
        body: formData,
      });

      return {
        url: data.url as string,
        type: (data.type as string) || file.type,
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat mengunggah file.';
      setError(msg);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadFile, isUploading, error };
};
