'use client';
import { useEffect, useState } from 'react';

type MotionPermission = 'unavailable' | 'prompt' | 'granted';

// 일부 브라우저에만 있는 함수라 기본 타입에 없다
type RequestPermission = () => Promise<'granted' | 'denied'>;

const getRequestPermission = (): RequestPermission | undefined =>
  (DeviceOrientationEvent as unknown as { requestPermission?: RequestPermission })
    .requestPermission;

// 기울기 센서를 쓸 수 있는지 확인한다. 아이폰은 사용자가 버튼을 눌러 허용해야 한다
export const useMotionPermission = () => {
  const [permission, setPermission] = useState<MotionPermission>('unavailable');

  const request = async () => {
    try {
      const result = await getRequestPermission()?.();
      setPermission(result === 'denied' ? 'unavailable' : 'granted');
    } catch {
      // 버튼을 누르지 않고 부르면 아직 허용 전일 때만 오류가 난다
      setPermission('prompt');
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: 처음 한 번만 확인한다
  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('DeviceOrientationEvent' in window && !isReducedMotion) request();
  }, []);

  return { permission, request };
};
