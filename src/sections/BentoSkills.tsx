import type { ReactElement } from 'react'
import { ArrowUpRight, Boxes, Braces, Cloud, Database } from 'lucide-react'
import { StaggerContainer } from '../components/animations/StaggerContainer'
import { StaggerItem } from '../components/animations/StaggerItem'

interface SkillCardProps {
    eyebrow: string
    title: string
    skills: string[]
    icon: ReactElement
    className: string
    description?: string
    featured?: boolean
}

const skillCards: SkillCardProps[] = [
    {
        eyebrow: '01 / Core',
        title: 'Core & Arquitetura',
        description: 'Onde me sinto mais em casa. Projetando microsserviços robustos com C# e .NET, garantindo Clean Code e princípios SOLID aplicados na prática.',
        skills: ['C# .NET (Core, 6, 8 e 10)', 'Golang', 'Microsserviços', 'APIs REST', 'SOLID', 'Clean Code', 'TDD', 'Mensageria', 'Observabilidade', 'CQRS', 'DDD', 'Event Sourcing'],
        icon: <Braces className="size-6" />,
        className: 'md:col-span-2 md:row-span-2',
        featured: true,
    },
    {
        eyebrow: '02 / Operação',
        title: 'Cloud & Entrega',
        description: 'Cuidando do ciclo de vida completo: do repositório à produção com AWS, Azure DevOps e automações via RabbitMQ.',
        skills: ['AWS (EC2, S3, Lambda)', 'Azure DevOps (CI/CD)', 'Docker', 'Kubernetes', 'Aspire', 'RabbitMQ', 'Kafka', 'Redis'],
        icon: <Cloud className="size-6" />,
        className: 'md:col-span-2',
    },
    {
        eyebrow: '03 / Interface',
        title: 'Frontend',
        skills: ['JavaScript', 'ReactJS', 'AngularJS', 'JavaScript', 'TypeScript'],
        icon: <Boxes className="size-6" />,
        className: 'md:col-span-1',
    },
    {
        eyebrow: '04 / Dados',
        title: 'Bancos de Dados',
        skills: ['SQL Server', 'Oracle SQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Cassandra', 'DynamoDB'],
        icon: <Database className="size-6" />,
        className: 'md:col-span-1',
    },
]

function SkillCard({ eyebrow, title, description, skills, icon, className, featured = false }: SkillCardProps): ReactElement {
    return (
        <article className={`group relative overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 ${className}`}>
            <div className="mb-12 flex items-start justify-between text-ink/45">
                <span className="font-mono text-xs uppercase tracking-[0.18em]">{eyebrow}</span>
                <span className="transition-transform duration-300 group-hover:rotate-45">{icon}</span>
            </div>
            <div className="relative z-10">
                <h3 className={`font-bold leading-[0.95] tracking-[-0.055em] ${featured ? 'max-w-sm text-4xl sm:text-5xl' : 'text-3xl'}`}>
                    {title}
                </h3>
                {description && <p className="mt-5 max-w-lg text-sm leading-[1.6] text-ink/55">{description}</p>}
                <ul className="mt-8 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-ink/10 bg-canvas px-3 py-1.5 text-xs font-semibold text-ink/65">
                            {skill}
                        </li>
                    ))}
                </ul>
            </div>
            {featured && <ArrowUpRight className="absolute bottom-7 right-7 size-8 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />}
        </article>
    )
}

export function BentoSkills(): ReactElement {
    return (
        <section id="especialidades" className="bg-canvas px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 flex flex-col justify-between gap-6 border-t border-ink/15 pt-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/45">02 / Especialidades</p>
                        <h2 className="mt-5 max-w-xl text-5xl font-extrabold leading-[0.9] tracking-[-0.07em] sm:text-7xl">Minhas Ferramentas de Construção.</h2>
                    </div>
                    <p className="max-w-xs text-sm leading-[1.6] text-ink/55">Uma combinação prática de engenharia, produto e infraestrutura para transformar complexidade em sistemas confiáveis.</p>
                </div>
                <StaggerContainer className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4" staggerDelay={0.26}>
                    {skillCards.map((card) => (
                        <StaggerItem key={card.title} className={card.className}>
                            <SkillCard {...card} className="h-full" />
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}