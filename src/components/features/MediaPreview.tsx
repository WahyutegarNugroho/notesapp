import React from 'react';

interface MediaPreviewProps {
  fileUrl: string;
  fileType: string;
  altText?: string;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  fileUrl,
  fileType,
  altText = 'Lampiran gambar catatan',
}) => {
  const isVideo = fileType.startsWith('video/');

  if (isVideo) {
    return (
      <div className="rounded-xl overflow-hidden border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#F3F5F9] dark:bg-[#1B1F2A]">
        <video controls className="w-full max-h-96 object-contain">
          <source src={fileUrl} type={fileType} />
          Browser Anda tidak mendukung pemutar video.
        </video>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#F3F5F9] dark:bg-[#1B1F2A] flex items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fileUrl}
        alt={altText}
        className="w-full max-h-96 object-contain"
        loading="lazy"
      />
    </div>
  );
};
