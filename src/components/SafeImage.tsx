"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An <img> that shows a fallback if the file does not exist (yet).
 * Used for the profile photo and the certificate images, so the site
 * looks clean even before you add those files.
 */
export default function SafeImage({
  src,
  alt,
  className,
  fallback,
  onFail,
}: {
  src: string;
  alt: string;
  className?: string;
  fallback: React.ReactNode;
  onFail?: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  const fail = () => {
    setFailed(true);
    onFail?.();
  };

  // The image may already have failed before React attached the error handler
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) fail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (failed || !src) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} className={className} onError={fail} />
  );
}
