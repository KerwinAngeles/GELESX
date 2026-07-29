<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)

const team = [
  {
    name: 'Alex Rivera',
    role: 'Founder & CEO',
    bio: 'Product engineer with 10+ years building software across fintech, health and AI.',
    initials: 'AR',
    gradient: 'from-amber-400 to-orange-500',
    social: { github: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Sofia Chen',
    role: 'Head of Engineering',
    bio: 'Systems architect obsessed with clean APIs, scalable infrastructure and developer experience.',
    initials: 'SC',
    gradient: 'from-sky-400 to-blue-500',
    social: { github: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Marcus Webb',
    role: 'Lead AI Engineer',
    bio: 'ML researcher turned product builder. Specializes in LLMs, RAG pipelines and production AI.',
    initials: 'MW',
    gradient: 'from-violet-400 to-purple-600',
    social: { github: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Priya Nair',
    role: 'Head of Design',
    bio: 'Designer who codes. Creates systems that are beautiful, accessible and built to scale.',
    initials: 'PN',
    gradient: 'from-emerald-400 to-teal-500',
    social: { github: '#', linkedin: '#', twitter: '#' },
  },
]

onMounted(() => {
  const header = Array.from(sectionRef.value?.querySelectorAll('.th-item') ?? [])
  const cards  = Array.from(sectionRef.value?.querySelectorAll('.team-card') ?? [])

  gsap.set([...header, ...cards], { y: 24, opacity: 0 })

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 78%',
    onEnter: () => {
      gsap.to(header, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      gsap.to(cards,  { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2 })
    },
  })
})
</script>

<template>
  <section ref="sectionRef" id="team" class="bg-[#05050a] border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

    <!-- Header -->
    <div class="mb-14 flex items-end justify-between">
      <div class="flex flex-col gap-3 max-w-xl">
        <span class="th-item text-[10px] font-semibold uppercase tracking-widest text-amber-400">
          The team
        </span>
        <h2 class="th-item text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
          Who builds it.
        </h2>
        <p class="th-item text-base text-gray-500 leading-relaxed">
          A small, senior team. Every person here has shipped real products at scale.
        </p>
      </div>
      <span class="th-item hidden text-[10px] font-mono text-gray-700 md:block">
        {{ team.length }} people
      </span>
    </div>

    <!-- Team grid -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="member in team"
        :key="member.name"
        class="team-card group flex flex-col gap-5 rounded-2xl border border-white/6 bg-white/2 p-6 transition-all duration-300 hover:border-white/12"
      >
        <!-- Avatar -->
        <div class="flex items-start justify-between">
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-bold text-white"
            :class="member.gradient"
          >
            {{ member.initials }}
          </div>

          <!-- Social links -->
          <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <a :href="member.social.linkedin"
              class="flex h-7 w-7 items-center justify-center rounded-lg border border-white/8 text-gray-600 hover:text-white hover:border-white/20 transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="currentColor" class="w-3 h-3">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a :href="member.social.github"
              class="flex h-7 w-7 items-center justify-center rounded-lg border border-white/8 text-gray-600 hover:text-white hover:border-white/20 transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="currentColor" class="w-3 h-3">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Info -->
        <div class="flex flex-col gap-1.5">
          <h3 class="text-sm font-bold text-white">{{ member.name }}</h3>
          <p class="text-[11px] font-semibold uppercase tracking-widest text-amber-400/80">{{ member.role }}</p>
        </div>

        <p class="text-xs text-gray-500 leading-relaxed">{{ member.bio }}</p>
      </div>
    </div>

  </section>
</template>
