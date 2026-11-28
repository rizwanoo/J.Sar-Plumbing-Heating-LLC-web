import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectPosition?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  objectPosition = 'center center',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1A222D] text-[#FAF9F6] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-8 h-8 text-[#3D87C7] mb-3" aria-hidden="true" />
        <span className="text-sm font-medium text-[#B9C2CA] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`editorial-media-wrap relative overflow-hidden bg-[#1A222D] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover block ${imgClassName}`}
      />
    </div>
  );
}
