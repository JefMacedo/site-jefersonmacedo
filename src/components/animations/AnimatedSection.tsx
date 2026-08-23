import type { HTMLAttributes, ReactElement, ReactNode } from 'react'
import { FadeUp } from './FadeUp'

export interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
    children: ReactNode
    delay?: number
}

export function AnimatedSection({ children, delay = 0, className, ...props }: AnimatedSectionProps): ReactElement {
    return (
        <section {...props} className={`px-6 py-24 sm:px-10 lg:px-16 lg:py-32 ${className ?? ''}`}>
            <FadeUp delay={delay}>
                {children}
            </FadeUp>
        </section>
    )
}