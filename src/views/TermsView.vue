<script setup lang="ts">
import LegalLayout from '@/components/LegalLayout.vue'

const sections = [
  { id: 'acceptance',   heading: '1. Acceptance' },
  { id: 'services',     heading: '2. Services' },
  { id: 'obligations',  heading: '3. Your Obligations' },
  { id: 'ip',           heading: '4. Intellectual Property' },
  { id: 'payment',      heading: '5. Payment Terms' },
  { id: 'liability',    heading: '6. Limitation of Liability' },
  { id: 'termination',  heading: '7. Termination' },
  { id: 'governing',    heading: '8. Governing Law' },
  { id: 'contact',      heading: '9. Contact' },
]
</script>

<template>
  <LegalLayout
    title="Terms of Service"
    subtitle="The rules and agreements governing your use of GELESX services."
    updated="May 31, 2025"
    :sections="sections"
  >

    <section id="acceptance" class="legal-section">
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing our website or engaging GELESX for any services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
      <p>These Terms apply to all visitors, clients, and others who access or use our services. We reserve the right to update these Terms at any time with notice posted on this page.</p>
    </section>

    <section id="services" class="legal-section">
      <h2>2. Services Description</h2>
      <p>GELESX is a product studio providing software development, design, AI integration, and digital health technology services. The specific scope, deliverables, timeline, and pricing for any engagement are defined in a separate Statement of Work (SOW) or Service Agreement signed by both parties.</p>
      <p>We reserve the right to refuse service to anyone for any reason at any time, and to modify or discontinue any aspect of our services without prior notice.</p>
    </section>

    <section id="obligations" class="legal-section">
      <h2>3. Your Obligations</h2>
      <p>When engaging our services, you agree to:</p>
      <ul>
        <li>Provide accurate, complete, and timely information necessary to deliver the agreed services.</li>
        <li>Designate a point of contact authorized to make decisions about the project.</li>
        <li>Review and provide feedback on deliverables within agreed timeframes.</li>
        <li>Not use our services for any unlawful purpose or in violation of any applicable regulations.</li>
        <li>Not attempt to gain unauthorized access to our systems or other clients' information.</li>
        <li>Comply with all applicable laws regarding your use of the deliverables we produce.</li>
      </ul>
    </section>

    <section id="ip" class="legal-section">
      <h2>4. Intellectual Property</h2>
      <p><strong>Client-owned work:</strong> Upon full payment of all fees, GELESX assigns to the client all intellectual property rights in the custom deliverables created specifically for that engagement, as defined in the Statement of Work.</p>
      <p><strong>Pre-existing IP:</strong> Any tools, frameworks, libraries, or methodologies developed by GELESX prior to or independently of the engagement remain the exclusive property of GELESX. We grant clients a non-exclusive license to use such elements as incorporated into their deliverables.</p>
      <p><strong>Third-party components:</strong> Open-source software and third-party libraries used in deliverables remain subject to their respective licenses. We will disclose significant third-party components used in your project.</p>
      <p>GELESX retains the right to reference the project in its portfolio unless the client requests confidentiality in writing.</p>
    </section>

    <section id="payment" class="legal-section">
      <h2>5. Payment Terms</h2>
      <p>Payment terms are defined in each individual engagement agreement. Generally:</p>
      <ul>
        <li>Invoices are due within 14 days of issuance unless otherwise agreed in writing.</li>
        <li>Late payments may incur interest at 1.5% per month or the maximum rate permitted by law.</li>
        <li>Work may be paused for invoices overdue by more than 30 days.</li>
        <li>All fees are exclusive of applicable taxes unless stated otherwise.</li>
      </ul>
    </section>

    <section id="liability" class="legal-section">
      <h2>6. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, GELESX shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, goodwill, or business interruption.</p>
      <p>Our total liability to you for any claims arising from our services shall not exceed the total fees paid by you to GELESX in the three months preceding the claim.</p>
      <p>Some jurisdictions do not allow the exclusion or limitation of liability for consequential damages, so the above limitation may not apply to you.</p>
    </section>

    <section id="termination" class="legal-section">
      <h2>7. Termination</h2>
      <p>Either party may terminate an engagement by providing written notice as specified in the applicable Statement of Work. Upon termination:</p>
      <ul>
        <li>The client shall pay for all work completed up to the termination date.</li>
        <li>GELESX will deliver all completed work product within 14 days of receiving final payment.</li>
        <li>Both parties shall return or destroy confidential information of the other party.</li>
      </ul>
      <p>GELESX may terminate immediately and without notice if you violate these Terms or engage in any fraudulent or illegal activity.</p>
    </section>

    <section id="governing" class="legal-section">
      <h2>8. Governing Law</h2>
      <p>These Terms shall be governed by and construed in accordance with applicable law, without regard to conflict of law provisions. Any disputes arising from these Terms or our services shall first be attempted to be resolved through good-faith negotiation between the parties.</p>
      <p>If negotiation fails, disputes shall be resolved through binding arbitration, unless either party elects to bring a claim in small claims court.</p>
    </section>

    <section id="contact" class="legal-section">
      <h2>9. Contact Us</h2>
      <p>For questions about these Terms of Service, please reach out:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:legal@gelesx.com">legal@gelesx.com</a></li>
        <li><strong>General inquiries:</strong> <a href="mailto:info@gelesx.com">info@gelesx.com</a></li>
      </ul>
    </section>

  </LegalLayout>
</template>

<style scoped>
.legal-section { padding-bottom: 3rem; margin-bottom: 3rem; border-bottom: 1px solid rgba(255,255,255,0.06); }
.legal-section:last-child { border-bottom: none; }
.legal-section h2 { font-size: 1.25rem; font-weight: 700; color: white; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
.legal-section p { color: rgb(156,163,175); line-height: 1.75; margin-bottom: 1rem; font-size: 0.9375rem; }
.legal-section ul { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; margin-bottom: 1rem; padding-left: 0; }
.legal-section ul li { color: rgb(156,163,175); font-size: 0.9375rem; line-height: 1.7; padding-left: 1.25rem; position: relative; }
.legal-section ul li::before { content: ''; position: absolute; left: 0; top: 0.65em; width: 5px; height: 5px; border-radius: 50%; background: rgba(245,158,11,0.6); }
.legal-section strong { color: rgba(255,255,255,0.85); font-weight: 600; }
.legal-section a { color: #f59e0b; text-decoration: none; border-bottom: 1px solid rgba(245,158,11,0.25); transition: border-color 0.2s; }
.legal-section a:hover { border-color: rgba(245,158,11,0.7); }
</style>
