import { useEffect, useRef } from 'react';

/**
 * Calls `onFrame` with the milliseconds since the previous frame while `isRunning` is true.
 * Stops while the tab is hidden, and the first frame after it comes back counts as zero time,
 * so a game does not jump ahead.
 */
export const useAnimationFrame = (onFrame: (frameMs: number) => void, isRunning: boolean) => {
	const onFrameRef = useRef(onFrame);

	useEffect(() => {
		onFrameRef.current = onFrame;
	}, [onFrame]);

	useEffect(() => {
		if (!isRunning) {
			return undefined;
		}

		let frameId = 0;
		let previousTime: number | null = null;

		const loop = (time: number) => {
			onFrameRef.current(previousTime === null ? 0 : time - previousTime);
			previousTime = time;
			frameId = requestAnimationFrame(loop);
		};

		const start = () => {
			previousTime = null;
			frameId = requestAnimationFrame(loop);
		};

		const handleVisibilityChange = () => {
			cancelAnimationFrame(frameId);

			if (!document.hidden) {
				start();
			}
		};

		start();
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => {
			cancelAnimationFrame(frameId);
			document.removeEventListener('visibilitychange', handleVisibilityChange);
		};
	}, [isRunning]);
};
