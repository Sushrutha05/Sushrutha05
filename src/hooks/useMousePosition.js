import { useEffect } from 'react';
import { useMotionValue } from 'framer-motion';

/**
 * Custom hook to track mouse position using Framer Motion values.
 * Avoids re-rendering React components on every cursor move.
 */
export const useMousePosition = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return { x: mouseX, y: mouseY };
};

export default useMousePosition;
