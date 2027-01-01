import React, { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    duration?: number;
    className?: string;
    stagger?: boolean;       // enable staggered children
    staggerDelay?: number;   // delay between each child
}

// Variants for the parent when stagger=true
const containerVariants = (staggerDelay: number) => ({
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.05,
        },
    },
});

const childVariants = (direction: FadeInProps['direction']) => ({
    hidden: {
        opacity: 0,
        y: direction === 'up' ? 36 : direction === 'down' ? -36 : 0, scale: .97, filter: 'blur(6px)', clipPath: 'inset(0 0 14% 0 round 24px)',
        x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
    },
    visible: {
        opacity: 1,
        y: 0,
        x: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0 round 24px)',
        transition: { duration: 0.65, ease: [0.22,1,0.36,1] as const },
    },
});

const FadeIn: React.FC<FadeInProps> = ({
    children,
    delay = 0,
    direction = 'up',
    duration = 0.5,
    className = '',
    stagger = false,
    staggerDelay = 0.08,
}) => {
    const reduce = useReducedMotion();
    const hiddenState = {
        opacity: 0,
        y: reduce ? 0 : direction === 'up' ? 44 : direction === 'down' ? -44 : 0, scale: reduce ? 1 : .975, filter: reduce ? 'blur(0px)' : 'blur(7px)', clipPath: reduce ? 'inset(0 0 0% 0)' : 'inset(0 0 14% 0 round 24px)',
        x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    };

    if (stagger) {
        return (
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={containerVariants(staggerDelay)}
                className={className}
            >
                {React.Children.map(children, (child) =>
                    child ? (
                        <motion.div variants={childVariants(direction)}>
                            {child}
                        </motion.div>
                    ) : null
                )}
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={hiddenState}
            whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0 round 24px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: reduce ? 0 : Math.max(duration, .65), delay: reduce ? 0 : delay, ease: [0.22,1,0.36,1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default FadeIn;
