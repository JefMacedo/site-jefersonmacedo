import type { ReactElement, ReactNode } from 'react'
import { motion, useInView, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion'
import { useRef } from 'react'

export interface StaggerContainerProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: ReactNode
    staggerDelay?: number
    delay?: number
}

export function StaggerContainer({ children, staggerDelay = 0.22, delay = 0.3, className, ...props }: StaggerContainerProps): ReactElement {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: false, amount: 0.15 })
    const shouldReduceMotion = useReducedMotion()
    const variants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delay: shouldReduceMotion ? 0 : delay,
                staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
            },
        },
    }

    return (
        <motion.div
            ref={ref}
            {...props}
            className={className}
            variants={variants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
        >
            {children}
        </motion.div>
    )
}