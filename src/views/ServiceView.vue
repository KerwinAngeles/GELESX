<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { gsap } from 'gsap'
import FooterSection from '@/components/FooterSection.vue'
import { useStartProject } from '@/composables/useStartProject'

const route  = useRoute()
const router = useRouter()
const { open: openProject } = useStartProject()

const catalog = [
  {
    num: '01',
    label: 'Technology',
    accent: '#f59e0b',
    description: 'Robust software on modern stacks. Clean architecture, high performance, and code that still scales in five years.',
    tags: ['Frontend', 'Backend / API', 'Cloud Infra', 'DevOps'],
    tagline: 'Built to last. Built to scale.',
    full: 'We engineer products with long-term maintainability at their core. From frontend to cloud infrastructure, every decision is made with scalability, performance, and developer experience in mind.',
    capabilities: [
      'Custom web & mobile applications',
      'API design & microservices architecture',
      'Cloud infrastructure & DevOps',
      'CI/CD pipelines & automation',
      'Performance auditing & optimization',
    ],
    approach: 'Architecture first, code second. We map out the full system before writing the first line — ensuring clean boundaries and zero tech debt from day one.',
    stack: ['Vue.js', 'React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    num: '02',
    label: 'Cloud',
    accent: '#38bdf8',
    description: 'Scalable, resilient cloud infrastructure built for performance. From architecture design to full deployment and cost optimization.',
    tags: ['AWS', 'GCP', 'Kubernetes', 'Terraform'],
    tagline: 'Scale without limits.',
    full: "We design and operate cloud infrastructure that is resilient, observable, and cost-efficient. Whether you're migrating, scaling, or building cloud-native from day one, we make sure your infrastructure never becomes a bottleneck.",
    capabilities: [
      'Cloud architecture & multi-cloud strategy',
      'AWS, GCP & Azure deployment',
      'Kubernetes & container orchestration',
      'Infrastructure as Code (Terraform)',
      'Cost optimization & FinOps',
    ],
    approach: 'Infrastructure as a product. We treat your cloud environment with the same engineering discipline as application code — versioned, tested, and automated end-to-end.',
    stack: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Terraform', 'Docker', 'Helm'],
  },
  {
    num: '03',
    label: 'AI',
    accent: '#c084fc',
    description: 'Custom AI models, LLM integrations and intelligent pipelines that turn raw data into decisions.',
    tags: ['LLMs', 'ML Pipelines', 'AI Agents', 'Vision'],
    tagline: 'From raw data to real decisions.',
    full: 'We build AI systems that are production-ready, not just impressive demos. From fine-tuned language models to intelligent automation pipelines, we close the gap between AI potential and business value.',
    capabilities: [
      'LLM fine-tuning & RAG systems',
      'AI agent design & orchestration',
      'Computer vision pipelines',
      'ML model deployment & monitoring',
      'Intelligent data extraction',
    ],
    approach: 'Production over demos. We focus on reliability, latency, and cost efficiency — building AI systems that perform consistently in the real world, not just in controlled tests.',
    stack: ['Python', 'OpenAI', 'LangChain', 'PyTorch', 'FastAPI', 'Pinecone'],
  },
  {
    num: '04',
    label: 'Data',
    accent: '#fb923c',
    description: 'End-to-end data platforms that collect, transform, and surface insights. From pipelines to dashboards that teams actually use.',
    tags: ['Pipelines', 'Warehousing', 'Analytics', 'Streaming'],
    tagline: 'Turn data into decisions.',
    full: 'We build end-to-end data platforms that collect, transform, and surface insights across your organization. From raw event streams to executive dashboards, we turn data into a competitive advantage.',
    capabilities: [
      'Data pipeline design & engineering',
      'Cloud data warehousing & modeling',
      'Real-time streaming architectures',
      'Business intelligence & dashboards',
      'Data quality & governance frameworks',
    ],
    approach: 'Data as a product. We apply software engineering rigor to data work — versioned transformations, tested pipelines, and observable systems that teams can trust and act on.',
    stack: ['PostgreSQL', 'Snowflake', 'dbt', 'Apache Kafka', 'Spark', 'Airflow', 'Tableau'],
  },
]

const service = computed(() => catalog.find(s => s.num === route.params.num))

function goBack() {
  router.push('/').then(() => {
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  })
}

const allServices = catalog.filter(s => s.num !== route.params.num)

onMounted(() => {
  if (!service.value) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo('.sv-badge',  { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.2)
    .fromTo('.sv-title',  { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.35)
    .fromTo('.sv-sub',    { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.6)
    .fromTo('.sv-body',   { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.75)
})
</script>

<template>
  <div v-if="service" class="min-h-screen bg-[#05050a] text-white">

    <!-- Accent glow -->
    <div
      class="pointer-events-none fixed top-0 right-0 w-[600px] h-[500px] z-0"
      :style="`background: radial-gradient(ellipse at top right, ${service.accent}10 0%, transparent 65%); filter: blur(80px);`"
      aria-hidden="true"
    />

    <!-- Ghost number watermark -->
    <div
      class="pointer-events-none fixed bottom-0 right-0 select-none leading-none font-black z-0"
      :style="`font-size: clamp(12rem, 24vw, 28rem); color: transparent; -webkit-text-stroke: 1px ${service.accent}06;`"
      aria-hidden="true"
    >{{ service.num }}</div>

    <!-- Top bar -->
    <div class="relative z-10 flex items-center justify-between px-12 pt-28 pb-8 md:px-20 lg:px-32">
      <button
        class="group flex items-center gap-2 text-xs font-medium text-gray-600 hover:text-white transition-colors duration-200"
        @click="goBack"
      >
        <span class="transition-transform duration-200 group-hover:-translate-x-1">←</span>
        All Services
      </button>
      <span class="font-mono text-[10px] text-gray-700">{{ service.num }} / 04</span>
    </div>

    <!-- Hero -->
    <section class="relative z-10 px-12 pt-8 pb-16 md:px-20 lg:px-32">
      <div class="flex flex-col gap-5">
        <div class="sv-badge flex items-center gap-3">
          <span class="font-mono text-[10px]" :style="`color: ${service.accent}`">{{ service.num }}</span>
          <div class="h-px w-6 opacity-30" :style="`background: ${service.accent}`" />
          <span class="text-[10px] font-semibold uppercase tracking-widest" :style="`color: ${service.accent}`">
            {{ service.tagline }}
          </span>
        </div>

        <h1
          class="sv-title font-black leading-[0.95] tracking-tighter text-white"
          style="font-size: clamp(3.5rem, 9vw, 10rem);"
        >
          {{ service.label }}
        </h1>

        <p class="sv-sub text-lg text-gray-400 max-w-xl leading-relaxed md:text-xl">
          {{ service.description }}
        </p>
      </div>
    </section>

    <!-- Divider -->
    <div class="relative z-10 mx-12 h-px bg-white/6 md:mx-20 lg:mx-32" />

    <!-- Main content -->
    <section class="sv-body relative z-10 px-12 py-16 md:px-20 lg:px-32">
      <div class="grid grid-cols-1 gap-16 lg:grid-cols-[3fr_2fr] lg:gap-24">

        <!-- Left: description + capabilities -->
        <div class="flex flex-col gap-12">
          <div class="flex flex-col gap-4">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">About</p>
            <p class="text-lg text-gray-300 leading-relaxed">{{ service.full }}</p>
          </div>

          <div class="flex flex-col gap-5">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Capabilities</p>
            <ul class="flex flex-col gap-3">
              <li
                v-for="cap in service.capabilities"
                :key="cap"
                class="flex items-start gap-4 group"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-150"
                  :style="`background: ${service.accent}`"
                />
                <span class="text-base text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                  {{ cap }}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right: approach + stack + CTA -->
        <div class="flex flex-col gap-8">

          <!-- Approach card -->
          <div
            class="flex flex-col gap-4 rounded-2xl border p-6"
            :style="`border-color: ${service.accent}18; background: ${service.accent}05;`"
          >
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Our approach</p>
            <p class="text-sm text-gray-400 leading-relaxed">{{ service.approach }}</p>
          </div>

          <!-- Stack -->
          <div class="flex flex-col gap-4">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Tech & tools</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tool in service.stack"
                :key="tool"
                class="rounded-full border px-3 py-1.5 text-xs font-medium"
                :style="`border-color: ${service.accent}22; color: ${service.accent}cc; background: ${service.accent}0a;`"
              >{{ tool }}</span>
            </div>
          </div>

          <!-- Tags -->
          <div class="flex flex-col gap-4">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Focus areas</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in service.tags"
                :key="tag"
                class="rounded-full border border-white/8 bg-white/4 px-3 py-1.5 text-xs font-medium text-gray-400"
              >{{ tag }}</span>
            </div>
          </div>

          <!-- CTA -->
          <button
            class="group mt-2 inline-flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/4 px-6 py-5 transition-all duration-300 hover:border-white/20 hover:bg-white/6"
            @click="openProject"
          >
            <div class="flex flex-col items-start gap-0.5">
              <span class="text-sm font-semibold text-white">Start a project</span>
              <span class="text-xs text-gray-600">Let's build with {{ service.label }}</span>
            </div>
            <span
              class="flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-all duration-300 group-hover:scale-110"
              :style="`border-color: ${service.accent}40; color: ${service.accent}; background: ${service.accent}0d;`"
            >→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Other services -->
    <section class="relative z-10 border-t border-white/6 px-12 py-16 md:px-20 lg:px-32">
      <p class="mb-8 text-[10px] font-semibold uppercase tracking-widest text-gray-600">Other services</p>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          v-for="s in allServices"
          :key="s.num"
          class="group flex items-center justify-between rounded-xl border border-white/6 px-5 py-4 text-left transition-all duration-200 hover:border-white/14 hover:bg-white/3"
          @click="router.push(`/services/${s.num}`)"
        >
          <div class="flex items-center gap-3">
            <span class="font-mono text-[10px] text-gray-700">{{ s.num }}</span>
            <span class="text-sm font-semibold text-gray-400 group-hover:text-white transition-colors duration-200">
              {{ s.label }}
            </span>
          </div>
          <span class="text-gray-700 group-hover:text-white transition-colors duration-200 text-xs">→</span>
        </button>
      </div>
    </section>

    <FooterSection />
  </div>

  <!-- 404 fallback -->
  <div v-else class="flex min-h-screen items-center justify-center bg-[#05050a]">
    <div class="text-center">
      <p class="text-6xl font-black text-white mb-4">404</p>
      <button class="text-gray-500 hover:text-white transition-colors" @click="router.push('/')">← Back home</button>
    </div>
  </div>
</template>
