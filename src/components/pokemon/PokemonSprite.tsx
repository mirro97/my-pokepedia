'use client';

import { useEffect, useRef } from 'react';

const MAX_SCALE = 4;
// 가득 찼을 때를 1로 본 크기. 카드에 여백이 남아 답답하지 않다
const FILL_RATIO = 0.74;

// 도트 크기가 제각각이라도 카드 안에서 비슷한 크기로 보이게 맞춘다
// 0.5배 단위로 키우면 고해상도 화면에서도 도트가 고르게 보인다
const getSpriteScale = (fullScale: number): number => {
  if (fullScale < 1) return fullScale;
  const scale = Math.round(fullScale * FILL_RATIO * 2) / 2;
  return Math.min(MAX_SCALE, Math.max(1, scale));
};

const fitSprite = (image: HTMLImageElement, frame: HTMLElement) => {
  if (!image.naturalWidth) {
    // 이미지를 불러오지 못하면 대체 텍스트라도 보인다
    if (image.complete) image.style.opacity = '1';
    return;
  }
  const scale = getSpriteScale(
    Math.min(
      (frame.clientWidth * 0.86) / image.naturalWidth,
      (frame.clientHeight * 0.84) / image.naturalHeight,
    ),
  );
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
    image.addEventListener('error', fit);
    return () => {
      observer.disconnect();
      image.removeEventListener('load', fit);
      image.removeEventListener('error', fit);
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
