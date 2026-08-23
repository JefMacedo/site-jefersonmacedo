import type { ReactElement } from 'react'
import { motion, type Variants } from 'framer-motion'
import type { Certification, EducationItem } from '../types/portfolio'

interface EducationProps {
    education: EducationItem[]
    certifications: Certification[]
}

const listVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function Education({ education, certifications }: EducationProps): ReactElement {
    return (
        <section id="formacao" className="bg-surface px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 border-t border-white/15 pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">05 / Formação</p>
                    <h2 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[0.9] tracking-[-0.07em] sm:text-7xl">Base sólida. Curiosidade contínua.</h2>
                </div>
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <h3 className="mb-8 text-sm font-bold uppercase tracking-[0.16em] text-accent">Educação</h3>
                        <motion.div variants={listVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="divide-y divide-white/15">
                            {education.map((item) => (
                                <motion.article key={`${item.institution}-${item.period}`} variants={itemVariants} className="py-7 first:pt-0">
                                    <p className="font-mono text-xs text-white/40">{item.period}</p>
                                    <h4 className="mt-4 text-xl font-bold leading-tight tracking-[-0.035em]">{item.course}</h4>
                                    <p className="mt-2 text-sm leading-[1.5] text-white/55">{item.institution}</p>
                                </motion.article>
                            ))}
                        </motion.div>
                    </div>
                    <div>
                        <h3 className="mb-8 text-sm font-bold uppercase tracking-[0.16em] text-accent">Certificações</h3>
                        <motion.ul variants={listVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="divide-y divide-white/15 border-t border-white/15">
                            {certifications.map((certification) => (
                                <motion.li key={certification.title} variants={itemVariants} className="py-6 text-lg font-medium leading-[1.35] tracking-[-0.02em] text-white/80">
                                    {certification.title}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </div>
                </div>
            </div>
        </section>
    )
}