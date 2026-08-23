import type { ReactElement } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'
import type { Project } from '../types/portfolio'

interface FeaturedProjectsProps {
    projects: Project[]
}

const listVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps): ReactElement {
    return (
        <section id="projetos" className="bg-canvas px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 border-t border-ink/15 pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/45">04 / Projetos em destaque</p>
                    <h2 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[0.9] tracking-[-0.07em] sm:text-7xl">Arquitetura que resolve problemas reais.</h2>
                </div>
                <motion.div
                    variants={listVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid gap-x-12 md:grid-cols-2"
                >
                    {projects.map((project) => (
                        <motion.article key={project.id} variants={itemVariants} className="group border-b border-ink/15 py-8 first:border-t md:first:border-t-0 md:nth-[2]:border-t">
                            <div className="flex items-start justify-between gap-5">
                                <span className="font-mono text-xs text-ink/40">{project.id}</span>
                                {project.link ? (
                                    <a href={project.link} aria-label={`Ver ${project.title}`} className="text-ink/45 transition-colors hover:text-blue">
                                        <ArrowUpRight className="size-5" />
                                    </a>
                                ) : (
                                    <ArrowUpRight className="size-5 text-ink/20 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                )}
                            </div>
                            <h3 className="mt-10 text-3xl font-bold leading-none tracking-[-0.055em] sm:text-4xl">{project.title}</h3>
                            <p className="mt-5 max-w-lg text-sm leading-[1.65] text-ink/60">{project.description}</p>
                            <ul className="mt-7 flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                    <li key={technology} className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[0.68rem] text-ink/70">
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}