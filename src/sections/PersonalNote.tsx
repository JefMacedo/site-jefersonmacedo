import type { ReactElement } from 'react'
import { FadeUp } from '../components/animations/FadeUp'
import type { Profile } from '../types/portfolio'

interface PersonalNoteProps {
    profile: Profile
}

export function PersonalNote({ profile }: PersonalNoteProps): ReactElement {
    return (
        <section className="bg-canvas px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <FadeUp className="grid gap-10 border-t border-ink/15 pt-5 lg:grid-cols-[0.32fr_0.68fr] lg:gap-10">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/45">Entre linhas de código</p>
                    <div>
                        <h2 className="max-w-xl text-5xl font-extrabold leading-[0.9] tracking-[-0.07em] sm:text-7xl">{profile.personalTitle}</h2>
                        <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-ink/65 sm:text-xl">{profile.personalText}</p>
                    </div>
                </FadeUp>
            </div>
        </section>
    )
}