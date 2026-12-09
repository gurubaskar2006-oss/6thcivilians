'use client'

import { motion } from 'framer-motion'
import { founders, brand, type Founder } from '@/data/content'
import { LinkedInIcon } from '@/components/social-icons'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useIsReducedMotion, EASE } from '@/components/motion'

function EditorialTeamCard({ member }: { member: Founder; index: number }) {
  return (
    <div className="group relative h-full rounded-2xl border border-[rgba(17,21,20,0.08)] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#0B5D4F] hover:shadow-lg hover:-translate-y-1">
      <div>
        {/* Editorial Index */}
        <div className="flex items-center justify-between border-b border-[rgba(17,21,20,0.06)] pb-4 mb-6">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525C58]">
            {member.role}
          </span>
        </div>

        {/* Name & Official Role */}
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111514] tracking-tight group-hover:text-[#073B32] transition-colors">
          {member.name}
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-[#0B5D4F] mt-1">
          {member.title}
        </p>

        {/* Short verified description */}
        {member.bio && (
          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#525C58]">
            {member.bio}
          </p>
        )}
      </div>

      {/* Verified LinkedIn Profile Link */}
      {member.linkedin ? (
        <div className="mt-8 pt-5 border-t border-[rgba(17,21,20,0.06)] flex items-center justify-between">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#073B32] hover:text-[#0B5D4F] transition-colors group/link"
            aria-label={`${member.name} on LinkedIn`}
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-[#073B32]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        </div>
      ) : null}
    </div>
  )
}

export function TeamDirectory() {
  const reduced = useIsReducedMotion()

  return (
    <section
      id="team"
      className="relative w-full py-24 sm:py-32 bg-[#F7F7F2] border-b border-[rgba(17,21,20,0.06)] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 sm:pb-16 border-b border-[rgba(17,21,20,0.08)]">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-2 w-2 rounded-full bg-[#073B32]" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#073B32]">
                LEADERSHIP & TEAM
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111514] leading-[1.08]">
              The people behind 6th Civilians.
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-[#525C58]">
              Meet our core team spanning engineering, architecture, product strategy, and quality assurance.
            </p>
          </div>
        </div>

        {/* Editorial Team Roster Grid (3x3 Layout for 9 Members) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {founders.map((member, idx) => (
            <motion.div
              key={member.name}
              className="h-full"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
            >
              <EditorialTeamCard member={member} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

