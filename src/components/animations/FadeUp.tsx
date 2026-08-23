import type { ReactElement, ReactNode } from 'react'
import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { useRef } from 'react'

export interface FadeUpProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: ReactNode
    delay?: number
}

export function FadeUp({ children, delay = 0.8, className, ...props }: FadeUpProps): ReactElement {
    const ref = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { once: false, amount: 0.15 })
    const shouldReduceMotion = useReducedMotion()

    return (
        <motion.div
            ref={ref}
            {...props}
            className={className}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView || shouldReduceMotion ? 0 : 30 }}
            transition={{
                duration: shouldReduceMotion ? 0.15 : 1.8,
                delay: shouldReduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    )
}