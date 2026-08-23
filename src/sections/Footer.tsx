import type { ReactElement } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

interface ContactLink {
    label: string
    href: string
    external?: boolean
}

const contactLinks: ContactLink[] = [
    { label: 'jhef.salles@gmail.com', href: 'mailto:jhef.salles@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jeferson-macedo', external: true },
    { label: 'GitHub', href: 'https://github.com/JefMacedo', external: true },
]

const ctaVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
}

export function Footer(): ReactElement {
    return (
        <footer id="contato" className="bg-surface px-6 pb-7 pt-24 text-white sm:px-10 lg:px-16 lg:pb-9 lg:pt-32">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    variants={ctaVariants}
                    className="border-t border-white/15 pt-5"
                >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">06 / Contato</p>
                    <h2 className="mt-8 max-w-5xl text-[clamp(3.5rem,9vw,9.5rem)] font-extrabold leading-[0.86] tracking-[-0.075em]">
                        Vamos construir algo <span className="text-accent">juntos?</span>
                    </h2>
                </motion.div>

                <nav aria-label="Links de contato" className="mt-16 flex flex-col gap-5 border-b border-white/15 pb-16 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-4">
                    {contactLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noreferrer' : undefined}
                            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/65 transition-colors hover:text-accent"
                        >
                            <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 group-hover:after:w-full">
                                {link.label}
                            </span>
                            {link.external && <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                        </a>
                    ))}
                </nav>

                <div className="flex flex-col gap-3 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
                    <span>© 2026 Jeferson Macedo. Desenvolvido com React &amp; Tailwind.</span>
                    <span className="font-mono uppercase tracking-[0.16em]">Feito para evoluir</span>
                </div>
            </div>
        </footer>
    )
}