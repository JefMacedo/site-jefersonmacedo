import type { ReactElement, ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion'

export interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: ReactNode
}

export function StaggerItem({ children, className, ...props }: StaggerItemProps): ReactElement {
    const shouldReduceMotion = useReducedMotion()
    const variants: Variants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0.15 : 0.8,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    }

    return (
        <motion.div {...props} className={className} variants={variants}>
            {children}
        </motion.div>
    )
}