import { Variants } from "framer-motion";

/**
 * Animation Utilities for Framer Motion
 * 
 * Performance-optimized animations using GPU-friendly properties:
 * - transform (translate, scale, rotate)
 * - opacity
 * 
 * Avoid: width, height, top, left, margin, padding
 */

// Standard viewport configuration
export const viewportConfig = {
    once: true, // Trigger animation only once
    margin: "-100px", // Start animation slightly before element enters viewport
    amount: 0.3 // Trigger when 30% of element is visible
};

// Fade In Animation
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Fade In + Slide Up
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] // Custom easing
        }
    }
};

// Fade In + Slide Down
export const fadeInDown: Variants = {
    hidden: { opacity: 0, y: -40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Fade In + Slide Left
export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Fade In + Slide Right
export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Scale Up Animation
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

// Stagger Container (for lists/grids)
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1, // Delay between each child
            delayChildren: 0.2 // Initial delay before first child
        }
    }
};

// Stagger Item (child of staggerContainer)
export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

// Card Hover Effect
export const cardHover = {
    rest: { scale: 1, y: 0 },
    hover: {
        scale: 1.03,
        y: -8,
        transition: {
            duration: 0.3,
            ease: "easeOut"
        }
    }
};

// Smooth Reveal (for images/videos)
export const smoothReveal: Variants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    }
};

// Text Reveal (for headings)
export const textReveal: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94]
        }
    }
};

// Floating Animation (continuous)
export const floating = {
    y: [0, -10, 0],
    transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
    }
};

// Pulse Animation (continuous)
export const pulse = {
    scale: [1, 1.05, 1],
    transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
    }
};

/**
 * Helper function to create custom delay
 */
export const withDelay = (variant: Variants, delay: number): Variants => {
    return {
        ...variant,
        visible: {
            ...variant.visible,
            transition: {
                ...(variant.visible as any).transition,
                delay
            }
        }
    };
};

/**
 * Responsive animation - disable on mobile if needed
 */
export const responsiveAnimation = (isMobile: boolean, variant: Variants): Variants => {
    if (isMobile) {
        return {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.3 } }
        };
    }
    return variant;
};
