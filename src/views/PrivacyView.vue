<script setup lang="ts">
import LegalLayout from '@/components/LegalLayout.vue'

const sections = [
  { id: 'introduction',   heading: '1. Introduction' },
  { id: 'data-collect',   heading: '2. Data We Collect' },
  { id: 'how-we-use',     heading: '3. How We Use It' },
  { id: 'sharing',        heading: '4. Data Sharing' },
  { id: 'your-rights',    heading: '5. Your Rights' },
  { id: 'retention',      heading: '6. Data Retention' },
  { id: 'security',       heading: '7. Security' },
  { id: 'contact',        heading: '8. Contact' },
]
</script>

<template>
  <LegalLayout
    title="Privacy Policy"
    subtitle="How GELESX collects, uses, and protects your personal information."
    updated="May 31, 2025"
    :sections="sections"
  >

    <section id="introduction" class="legal-section">
      <h2>1. Introduction</h2>
      <p>GELESX ("we," "our," or "us") is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website or engage with our services.</p>
      <p>By using our website or services, you agree to the collection and use of information in accordance with this policy. If you disagree with any part, please discontinue use of our services.</p>
    </section>

    <section id="data-collect" class="legal-section">
      <h2>2. Data We Collect</h2>
      <p>We may collect the following categories of personal data:</p>
      <ul>
        <li><strong>Contact information</strong> — name, email address, phone number, and company name when you submit a project inquiry.</li>
        <li><strong>Usage data</strong> — information your browser sends such as IP address, browser type, pages visited, time and date of visits, and time spent on pages.</li>
        <li><strong>Communications</strong> — records of any correspondence you initiate with us, including emails and form submissions.</li>
        <li><strong>Technical data</strong> — device identifiers, operating system, and browser configuration collected through cookies and similar technologies.</li>
      </ul>
      <p>We do not collect sensitive personal data such as racial or ethnic origin, political opinions, health information, or financial account numbers.</p>
    </section>

    <section id="how-we-use" class="legal-section">
      <h2>3. How We Use Your Data</h2>
      <p>We use the data we collect for the following purposes:</p>
      <ul>
        <li>To respond to project inquiries and communicate about potential engagements.</li>
        <li>To improve our website functionality and user experience.</li>
        <li>To analyze usage trends and optimize our services.</li>
        <li>To send relevant updates, newsletters, or promotional content — only with your explicit consent.</li>
        <li>To comply with legal obligations and enforce our terms.</li>
      </ul>
      <p>We will not use your data for automated decision-making or profiling that produces legal effects.</p>
    </section>

    <section id="sharing" class="legal-section">
      <h2>4. Data Sharing</h2>
      <p>We do not sell, trade, or rent your personal data to third parties. We may share your information with:</p>
      <ul>
        <li><strong>Service providers</strong> — trusted third parties who assist in operating our website (e.g., hosting, analytics, email delivery), bound by confidentiality agreements.</li>
        <li><strong>Legal requirements</strong> — when required by law, court order, or governmental authority.</li>
        <li><strong>Business transfers</strong> — in the event of a merger, acquisition, or sale of assets, your data may be transferred as part of that transaction.</li>
      </ul>
    </section>

    <section id="your-rights" class="legal-section">
      <h2>5. Your Rights</h2>
      <p>Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
      <ul>
        <li><strong>Access</strong> — request a copy of the personal data we hold about you.</li>
        <li><strong>Rectification</strong> — request correction of inaccurate or incomplete data.</li>
        <li><strong>Erasure</strong> — request deletion of your personal data under certain conditions.</li>
        <li><strong>Restriction</strong> — request that we limit the processing of your data.</li>
        <li><strong>Portability</strong> — receive your data in a structured, machine-readable format.</li>
        <li><strong>Objection</strong> — object to processing based on legitimate interests or direct marketing.</li>
        <li><strong>Withdraw consent</strong> — where processing is based on consent, withdraw it at any time.</li>
      </ul>
      <p>To exercise any of these rights, contact us at <a href="mailto:privacy@gelesx.com">privacy@gelesx.com</a>. We will respond within 30 days.</p>
    </section>

    <section id="retention" class="legal-section">
      <h2>6. Data Retention</h2>
      <p>We retain personal data only for as long as necessary to fulfill the purposes outlined in this policy or as required by law. Project inquiry data is retained for up to 24 months. Website analytics data is retained in aggregated, anonymized form indefinitely.</p>
      <p>When data is no longer needed, we securely delete or anonymize it.</p>
    </section>

    <section id="security" class="legal-section">
      <h2>7. Security</h2>
      <p>We implement industry-standard security measures to protect your data, including encrypted data transmission (TLS/HTTPS), access controls, and regular security reviews. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your information to the best of our ability.</p>
    </section>

    <section id="contact" class="legal-section">
      <h2>8. Contact Us</h2>
      <p>If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:privacy@gelesx.com">privacy@gelesx.com</a></li>
        <li><strong>General:</strong> <a href="mailto:info@gelesx.com">info@gelesx.com</a></li>
      </ul>
      <p>We are committed to resolving any concerns about our handling of your personal data.</p>
    </section>

  </LegalLayout>
</template>

<style scoped>
.legal-section {
  padding-bottom: 3rem;
  margin-bottom: 3rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.legal-section:last-child {
  border-bottom: none;
}
.legal-section h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.25rem;
  letter-spacing: -0.02em;
}
.legal-section p {
  color: rgb(156,163,175);
  line-height: 1.75;
  margin-bottom: 1rem;
  font-size: 0.9375rem;
}
.legal-section ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin-bottom: 1rem;
  padding-left: 0;
}
.legal-section ul li {
  color: rgb(156,163,175);
  font-size: 0.9375rem;
  line-height: 1.7;
  padding-left: 1.25rem;
  position: relative;
}
.legal-section ul li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(245,158,11,0.6);
}
.legal-section strong {
  color: rgba(255,255,255,0.85);
  font-weight: 600;
}
.legal-section a {
  color: #f59e0b;
  text-decoration: none;
  border-bottom: 1px solid rgba(245,158,11,0.25);
  transition: border-color 0.2s;
}
.legal-section a:hover {
  border-color: rgba(245,158,11,0.7);
}
</style>
