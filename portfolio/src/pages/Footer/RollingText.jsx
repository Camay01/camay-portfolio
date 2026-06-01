import * as React from 'react';
import {
    motion,
    useInView,
} from 'framer-motion';

const ENTRY_ANIMATION = {
    initial: { rotateX: 0, y: 0, opacity: 1 },
    animate: { rotateX: 90, y: -20, opacity: 0 },
};

const EXIT_ANIMATION = {
    initial: { rotateX: -90, y: 20, opacity: 0 },
    animate: { rotateX: 0, y: 0, opacity: 1 },
};

const formatCharacter = (char) => (char === ' ' ? '\u00A0' : char);

function RollingText({
    transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    isHovered = false,
    text,
    className,
    ...props
}) {
    const characters = React.useMemo(() => text.split(''), [text]);

    return (
        <span
            className={`inline-block whitespace-nowrap ${className}`}
            {...props}
        >
            {characters.map((char, idx) => (
                <span
                    key={idx}
                    className="relative inline-block perspective-[1000px] preserve-3d h-[1.2em] overflow-hidden"
                    aria-hidden="true"
                >
                    {/* Top character (stays initially, rolls up) */}
                    <motion.span
                        className="inline-block"
                        initial={ENTRY_ANIMATION.initial}
                        animate={isHovered ? ENTRY_ANIMATION.animate : ENTRY_ANIMATION.initial}
                        transition={{
                            ...transition,
                            delay: idx * 0.03,
                        }}
                    >
                        {formatCharacter(char)}
                    </motion.span>

                    {/* Bottom character (hidden initially, rolls in from bottom) */}
                    <motion.span
                        className="absolute left-0 inline-block"
                        initial={EXIT_ANIMATION.initial}
                        animate={isHovered ? EXIT_ANIMATION.animate : EXIT_ANIMATION.initial}
                        transition={{
                            ...transition,
                            delay: idx * 0.03,
                        }}
                    >
                        {formatCharacter(char)}
                    </motion.span>
                </span>
            ))}
            <span className="sr-only">{text}</span>
        </span>
    );
}

export default RollingText;
