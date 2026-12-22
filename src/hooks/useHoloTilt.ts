'use client';
import { type PointerEvent, useCallback, useEffect, useRef } from 'react';

const MAX_TILT = 18;
const EASING = 0.14;
const REST = { x: 0.5, y: 0.5, active: 0 };

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

// 포인터 위치를 부드럽게 따라가며 .holo-card의 CSS 변수를 바꾼다. 매 프레임 바뀌므로 state를 쓰지 않는다
export const useHoloTilt = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const currentRef = useRef(REST);
  const targetRef = useRef(REST);

  const animate = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    const target = targetRef.current;
    const move = (from: number, to: number) =>
      Math.abs(to - from) < 0.002 ? to : from + (to - from) * EASING;
    const next = {
      x: move(currentRef.current.x, target.x),
      y: move(currentRef.current.y, target.y),
      active: move(currentRef.current.active, target.active),
    };
    currentRef.current = next;

    card.style.setProperty('--pointer-x', `${next.x * 100}%`);
    card.style.setProperty('--pointer-y', `${next.y * 100}%`);
    card.style.setProperty('--tilt-x', `${(0.5 - next.y) * MAX_TILT}deg`);
    card.style.setProperty('--tilt-y', `${(next.x - 0.5) * MAX_TILT}deg`);
    card.style.setProperty('--active', String(next.active));

    const isSettled = next.x === target.x && next.y === target.y && next.active === target.active;
    frameRef.current = isSettled ? 0 : requestAnimationFrame(animate);
  }, []);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const moveTo = (target: typeof REST) => {
    targetRef.current = target;
    if (!frameRef.current) frameRef.current = requestAnimationFrame(animate);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    moveTo({
      x: clamp((event.clientX - bounds.left) / bounds.width),
      y: clamp((event.clientY - bounds.top) / bounds.height),
      active: 1,
    });
  };

  const handlePointerEnd = () => moveTo(REST);

  return {
    ref: cardRef,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
  };
};
