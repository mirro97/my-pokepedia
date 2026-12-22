'use client';

import { useEffect, useRef } from 'react';

const MAX_SCALE = 4;

// 도트가 뭉개지지 않도록 부모 안에 들어가는 가장 큰 정수 배율로 맞춘다
const fitSprite = (image: HTMLImageElement, frame: HTMLElement) => {
  if (!image.naturalWidth) return;
  const ratio = Math.min(
    (frame.clientWidth * 0.86) / image.naturalWidth,
    (frame.clientHeight * 0.84) / image.naturalHeight,
  );
  const scale = ratio < 1 ? ratio : Math.min(MAX_SCALE, Math.floor(ratio));
  image.style.width = `${image.naturalWidth * scale}px`;
  image.style.opacity = '1';
};

interface PokemonSpriteProps {
  src: string;
  alt: string;
}

export default function PokemonSprite({ src, alt }: PokemonSpriteProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const frame = image?.parentElement;
    if (!image || !frame) return;

    const fit = () => fitSprite(image, frame);
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    image.addEventListener('load', fit);
    return () => {
      observer.disconnect();
      image.removeEventListener('load', fit);
    };
  }, []);

  return (
    <img
      ref={imageRef}
      src={src}
      alt={alt}
      loading="lazy"
      className="pixelated relative z-[1] max-w-none opacity-0"
    />
  );
}
