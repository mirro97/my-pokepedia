'use client';
import { type PointerEvent, useCallback, useEffect, useRef } from 'react';

const MAX_TILT = 18;
const EASING = 0.14;
const REST = { x: 0.5, y: 0.5, active: 0 };
// 폰을 15도쯤 기울이면 카드가 끝까지 기운다
const DEVICE_RANGE = 0.25;
const DEVICE_INTERVAL = 1000 / 60;
// 이보다 작은 변화는 화면에 보이지 않는다
const MIN_CHANGE = 0.002;

interface Direction {
  x: number;
  y: number;
  z: number;
}

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

// 화면을 기준으로 위쪽이 어느 방향인지 구한다. 각도를 그대로 쓰면 폰을 세우거나 옆으로 눕힐 때 값이 튄다
const getUpDirection = (beta: number, gamma: number, screenAngle: number): Direction => {
  const [b, g, s] = [beta, gamma, screenAngle].map((degree) => (degree * Math.PI) / 180);
  const x = -Math.cos(b) * Math.sin(g);
  const y = Math.sin(b);
  return {
    x: x * Math.cos(s) - y * Math.sin(s),
    y: x * Math.sin(s) + y * Math.cos(s),
    z: Math.cos(b) * Math.cos(g),
  };
};

// 포인터 위치나 폰 기울기를 부드럽게 따라가며 .holo-card의 CSS 변수를 바꾼다. 매 프레임 바뀌므로 state를 쓰지 않는다
export const useHoloTilt = (followsDevice = false) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const currentRef = useRef(REST);
  const targetRef = useRef(REST);
  const isPointerOnRef = useRef(false);

  const animate = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    const target = targetRef.current;
    const move = (from: number, to: number) =>
      Math.abs(to - from) < MIN_CHANGE ? to : from + (to - from) * EASING;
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

  const moveTo = useCallback(
    (target: typeof REST) => {
      targetRef.current = target;
      if (!frameRef.current) frameRef.current = requestAnimationFrame(animate);
    },
    [animate],
  );

  useEffect(() => {
    if (!followsDevice) return;
    let up: Direction | undefined;
    // 처음 들고 있던 자세를 기준으로 얼마나 기울였는지 잰다
    let base: Direction | undefined;
    let screenAngle = 0;
    let active = 0;
    let timer: number | undefined;

    const update = () => {
      if (!up || !base) return;
      const x = (up.x - base.x) / DEVICE_RANGE;
      const y = (base.y * up.z - base.z * up.y) / DEVICE_RANGE;
      const distance = Math.hypot(x, y);

      // 가만히 들고 있으면 그 자세가 새 기준이 되어 카드가 천천히 정면으로 돌아온다
      const speed = distance > 1 ? 0.05 : 0.005;
      base = {
        x: base.x + (up.x - base.x) * speed,
        y: base.y + (up.y - base.y) * speed,
        z: base.z + (up.z - base.z) * speed,
      };
      // 정면을 지날 때마다 그림자가 깜빡이지 않게 천천히 끄고, 작은 손떨림에는 켜지 않는다
      active = Math.max(clamp(distance * 1.7 - 0.2), active * 0.99);
      if (isPointerOnRef.current) return;

      const next = { x: clamp(0.5 + x / 2), y: clamp(0.5 + y / 2), active };
      const target = targetRef.current;
      const isSame =
        Math.abs(next.x - target.x) < MIN_CHANGE &&
        Math.abs(next.y - target.y) < MIN_CHANGE &&
        Math.abs(next.active - target.active) < MIN_CHANGE;
      if (!isSame) moveTo(next);
    };

    const handleOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
      // 센서가 없는 기기는 빈 값을 보낸다
      if (beta === null || gamma === null) return;
      const nextAngle = window.screen.orientation?.angle ?? 0;
      up = getUpDirection(beta, gamma, nextAngle);
      // 화면을 돌리면 좌우와 위아래가 바뀌므로 기준을 다시 잡는다
      if (!base || nextAngle !== screenAngle) base = up;
      screenAngle = nextAngle;
      // 폰이 멈추면 센서 신호가 끊기는 브라우저가 있어 신호와 따로 갱신한다
      timer ??= window.setInterval(update, DEVICE_INTERVAL);
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
      window.clearInterval(timer);
    };
  }, [followsDevice, moveTo]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    isPointerOnRef.current = true;
    const bounds = event.currentTarget.getBoundingClientRect();
    moveTo({
      x: clamp((event.clientX - bounds.left) / bounds.width),
      y: clamp((event.clientY - bounds.top) / bounds.height),
      active: 1,
    });
  };

  const handlePointerEnd = () => {
    isPointerOnRef.current = false;
    moveTo(REST);
  };

  return {
    ref: cardRef,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
  };
};
