<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const audited = [
    'Source code and dependencies.',
    'System architecture and trust boundaries.',
    'Access controls, secrets and deploy keys.',
    'Audit logs and detection coverage.'
  ] as const;

  const support = [
    'Preparation for third-party audits, and coordination during them.',
    'Severity assessment and triage of bounty reports.',
    'A closing report.'
  ] as const;
</script>

<ServicePageHero
  title="Security Audits and Code Review | Cyphermeister"
  description="Independent audits of code, architecture and configuration, with a prioritized remediation plan and support for third-party audits."
  h1="Independent security audits that find what scanners miss"
  subhead="Manual, expert review of code, architecture and configuration, backed by AI-assisted analysis and clear remediation steps."
  intro="Cyphermeister LLC reads the code and the configuration, then reports findings in a prioritized remediation plan. Cyphermeister LLC has been the point of contact for multiple third-party audits."
  primaryCta={{ label: 'Request an audit quote', href: '/contact' }}
  secondaryCta={{ label: 'Discuss audit readiness', href: '/contact' }}
/>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What is audited</h2>
          <ul class="detail-list">
            {#each audited as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>Audit support</h2>
          <ul class="detail-list">
            {#each support as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <div class="pattern-callout">
        <h2>Anonymized engagement pattern</h2>
        <p>
          A GitOps platform silently ignored a configured IP allowlist. A stolen deploy key was
          matched by fingerprint through audit-log forensics.
        </p>
      </div>
    </ScrollReveal>
  </div>
</section>
