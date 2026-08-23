import type { ReactElement } from 'react'
import { motion } from 'framer-motion'
import type { Experience as ExperienceItem } from '../types/portfolio'

interface ExperienceProps {
    experiences: ExperienceItem[]
}

export function Experience({ experiences }: ExperienceProps): ReactElement {
    return (
        <section id="experiencia" className="bg-surface px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 border-t border-white/15 pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">03 / Trajetória</p>
                    <h2 className="mt-5 max-w-2xl text-5xl font-extrabold leading-[0.9] tracking-[-0.07em] sm:text-7xl">Experiência que deixa rastro.</h2>
                </div>
                <div className="divide-y divide-white/15">
                    {experiences.map((item, index) => (
                        <motion.article
                            key={`${item.company}-${item.period}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className="grid gap-5 py-9 md:grid-cols-[0.32fr_0.68fr] md:gap-10 md:py-12"
                        >
                            <p className="font-mono text-xs uppercase leading-[1.6] tracking-[0.12em] text-accent">{item.period}</p>
                            <div>
                                <h3 className="text-2xl font-bold tracking-[-0.04em] sm:text-3xl">{item.company}</h3>
                                <p className="mt-2 text-sm font-semibold text-white/55">{item.role}</p>
                                <p className="mt-6 max-w-2xl text-base leading-[1.65] text-white/65">{item.description}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}