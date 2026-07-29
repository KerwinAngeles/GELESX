<script setup lang="ts">
import LegalLayout from '@/components/LegalLayout.vue'

const sections = [
  { id: 'what-are',     heading: '1. What Are Cookies' },
  { id: 'types',        heading: '2. Types We Use' },
  { id: 'third-party',  heading: '3. Third-Party Cookies' },
  { id: 'managing',     heading: '4. Managing Cookies' },
  { id: 'changes',      heading: '5. Policy Changes' },
  { id: 'contact',      heading: '6. Contact' },
]

const cookieTable = [
  { name: '_ga, _gid', type: 'Analytics', provider: 'Google Analytics', purpose: 'Distinguish users and sessions, measure site usage.', duration: '2 years / 24 hours' },
  { name: '_gat', type: 'Analytics', provider: 'Google Analytics', purpose: 'Throttle request rate.', duration: '1 minute' },
  { name: 'GELESX_session', type: 'Essential', provider: 'GELESX', purpose: 'Maintain session state for form submissions.', duration: 'Session' },
  { name: 'cookie_consent', type: 'Functional', provider: 'GELESX', purpose: 'Store your cookie consent preferences.', duration: '1 year' },
]
</script>

<template>
  <LegalLayout
    title="Cookie Policy"
    subtitle="How GELESX uses cookies and similar tracking technologies on our website."
    updated="May 31, 2025"
    :sections="sections"
  >

    <section id="what-are" class="legal-section">
      <h2>1. What Are Cookies</h2>
      <p>Cookies are small text files placed on your device when you visit a website. They help websites remember your preferences, understand how you use the site, and improve your experience.</p>
      <p>Similar technologies include web beacons, pixels, and local storage — all of which function in comparable ways. This policy covers all such technologies collectively referred to as "cookies."</p>
      <p>Cookies can be "persistent" (remain on your device for a set period) or "session" cookies (deleted when you close your browser).</p>
    </section>

    <section id="types" class="legal-section">
      <h2>2. Types of Cookies We Use</h2>
      <p>We use the following categories of cookies on our website:</p>

      <div class="cookie-category">
        <h3>Essential Cookies</h3>
        <p>Required for the website to function properly. These cannot be disabled as they enable core functionality such as security, form submissions, and accessibility. No personal data is stored beyond session identification.</p>
      </div>

      <div class="cookie-category">
        <h3>Analytics Cookies</h3>
        <p>Help us understand how visitors interact with our website by collecting and reporting usage data anonymously. This allows us to improve content, navigation, and performance. We use Google Analytics for this purpose.</p>
      </div>

      <div class="cookie-category">
        <h3>Functional Cookies</h3>
        <p>Remember your preferences and settings to provide a more personalized experience, such as storing your cookie consent preferences.</p>
      </div>

      <div class="cookie-category">
        <h3>Cookie Reference Table</h3>
        <div class="overflow-x-auto mt-4">
          <table>
            <thead>
              <tr>
                <th>Cookie Name</th>
                <th>Type</th>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in cookieTable" :key="c.name">
                <td><code>{{ c.name }}</code></td>
                <td>{{ c.type }}</td>
                <td>{{ c.provider }}</td>
                <td>{{ c.purpose }}</td>
                <td>{{ c.duration }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="third-party" class="legal-section">
      <h2>3. Third-Party Cookies</h2>
      <p>Some cookies are set by third-party services that appear on our pages. We do not control these cookies and they are subject to the respective third-party privacy policies:</p>
      <ul>
        <li><strong>Google Analytics</strong> — website usage analytics. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's Privacy Policy</a>.</li>
        <li><strong>Font providers</strong> — we may load fonts from Google Fonts or similar services, which may set technical cookies.</li>
      </ul>
      <p>We do not use advertising, remarketing, or social media tracking cookies.</p>
    </section>

    <section id="managing" class="legal-section">
      <h2>4. Managing Your Cookie Preferences</h2>
      <p>You have several options to control cookies:</p>
      <ul>
        <li><strong>Browser settings</strong> — most browsers allow you to refuse, delete, or receive alerts about cookies. Check your browser's help documentation for instructions.</li>
        <li><strong>Our consent banner</strong> — when you first visit our site, you can choose which non-essential cookies to accept.</li>
        <li><strong>Opt-out tools</strong> — for Google Analytics, you can install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics Opt-out Browser Add-on</a>.</li>
      </ul>
      <p>Please note that disabling certain cookies may affect the functionality of our website. Essential cookies cannot be disabled without impacting core site features.</p>
    </section>

    <section id="changes" class="legal-section">
      <h2>5. Changes to This Policy</h2>
      <p>We may update this Cookie Policy periodically to reflect changes in technology, regulation, or our practices. The "Last updated" date at the top of this page indicates when the policy was last revised.</p>
      <p>We encourage you to review this policy whenever you visit our website. Continued use of our website after any changes constitutes acceptance of the updated policy.</p>
    </section>

    <section id="contact" class="legal-section">
      <h2>6. Contact Us</h2>
      <p>If you have questions about our use of cookies, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:privacy@gelesx.com">privacy@gelesx.com</a></li>
        <li><strong>General:</strong> <a href="mailto:info@gelesx.com">info@gelesx.com</a></li>
      </ul>
    </section>

  </LegalLayout>
</template>

<style scoped>
.legal-section { padding-bottom: 3rem; margin-bottom: 3rem; border-bottom: 1px solid rgba(255,255,255,0.06); }
.legal-section:last-child { border-bottom: none; }
.legal-section h2 { font-size: 1.25rem; font-weight: 700; color: white; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
.legal-section h3 { font-size: 0.875rem; font-weight: 600; color: rgba(255,255,255,0.7); margin-bottom: 0.75rem; margin-top: 1.5rem; text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.7rem; }
.legal-section p { color: rgb(156,163,175); line-height: 1.75; margin-bottom: 1rem; font-size: 0.9375rem; }
.legal-section ul { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; margin-bottom: 1rem; padding-left: 0; }
.legal-section ul li { color: rgb(156,163,175); font-size: 0.9375rem; line-height: 1.7; padding-left: 1.25rem; position: relative; }
.legal-section ul li::before { content: ''; position: absolute; left: 0; top: 0.65em; width: 5px; height: 5px; border-radius: 50%; background: rgba(245,158,11,0.6); }
.legal-section strong { color: rgba(255,255,255,0.85); font-weight: 600; }
.legal-section a { color: #f59e0b; text-decoration: none; border-bottom: 1px solid rgba(245,158,11,0.25); transition: border-color 0.2s; }
.legal-section a:hover { border-color: rgba(245,158,11,0.7); }
.cookie-category { margin-bottom: 1.5rem; }
/* Table */
table { width: 100%; border-collapse: collapse; font-size: 0.8125rem; }
th { text-align: left; color: rgba(255,255,255,0.5); font-weight: 600; font-size: 0.6875rem; text-transform: uppercase; letter-spacing: 0.06em; padding: 0.625rem 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.08); }
td { color: rgb(156,163,175); padding: 0.75rem 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.05); vertical-align: top; }
tr:last-child td { border-bottom: none; }
code { font-family: monospace; font-size: 0.8rem; color: #f59e0b; background: rgba(245,158,11,0.08); padding: 0.1em 0.4em; border-radius: 4px; }
</style>
