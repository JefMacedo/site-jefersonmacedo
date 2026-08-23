import type { ReactElement } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import type { Profile } from '../types/portfolio'

interface HeroProps {
    profile: Profile
}

export function Hero({ profile }: HeroProps): ReactElement {
    return (
        <section className="relative isolate min-h-screen overflow-hidden bg-canvas px-6 py-6 text-ink sm:px-10 lg:px-16">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-ink/15" />
            <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col">
                <header className="flex items-center justify-between border-b border-ink/15 pb-5 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="font-mono text-sm tracking-normal">JM/26</span>
                    <span className="hidden sm:inline">Portfólio & currículo interativo</span>
                    <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {profile.availability}
                    </span>
                </header>

                <div className="grid flex-1 items-center gap-14 py-20 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                            <span className="h-px w-8 bg-ink/40" />
                            {profile.role}
                        </p>
                        <h1 className="max-w-5xl text-[clamp(3.75rem,9vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.075em]">
                            Ideias que <span className="text-blue">ganham</span> forma.
                        </h1>
                        <p className="mt-9 max-w-xl text-lg leading-[1.6] text-ink/65 sm:text-xl">
                            {profile.intro}
                        </p>
                        <div className="mt-10 flex flex-wrap gap-3">
                            <a
                                href="#projetos"
                                className="group inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-1"
                            >
                                Ver projetos
                                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                            <a
                                href="#contato"
                                className="inline-flex items-center gap-3 border border-ink/20 px-5 py-3.5 text-sm font-bold transition-colors hover:border-ink hover:bg-white"
                            >
                                Vamos conversar
                                <ArrowDownRight className="size-4" />
                            </a>
                        </div>
                    </motion.div>

                    <motion.aside
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="relative min-h-72 overflow-hidden bg-surface p-7 text-white sm:p-9"
                    >
                        <div className="absolute right-0 top-0 h-32 w-32 translate-x-1/3 -translate-y-1/3 rounded-full border-[18px] border-accent" />
                        <div className="relative flex h-full flex-col justify-between gap-20">
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">01 / Sobre</span>
                            <div>
                                <p className="text-3xl font-bold leading-tight tracking-[-0.05em] sm:text-4xl">
                                    Tecnologia com intenção, detalhe e impacto.
                                </p>
                                <p className="mt-6 flex items-center gap-2 text-sm text-white/55">
                                    <MapPin className="size-4 text-accent" />
                                    {profile.location}
                                </p>
                            </div>
                        </div>
                    </motion.aside>
                </div>

                <footer className="flex items-end justify-between border-t border-ink/15 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
                    <span>Scroll para explorar</span>
                    <span className="font-mono tracking-normal">© 2026</span>
                </footer>
            </div>
        </section>
    )
}