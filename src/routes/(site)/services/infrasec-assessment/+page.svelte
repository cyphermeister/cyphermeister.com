<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const assessed = [
    'Cloud accounts and identity configuration.',
    'Container images and runtime setup.',
    'CI/CD, the GitOps deployment path and deploy keys.',
    'Edge, network and zero-trust access controls.',
    'Source-control organization settings and audit logs.'
  ] as const;

  const method = [
    'Configuration review plus targeted testing.',
    'Audit-log forensics when something looks wrong.',
    'A prioritized hardening plan with owners and effort.'
  ] as const;
</script>

<ServicePageHero
  title="Infrastructure Security Assessment | Cyphermeister"
  description="Hardening reviews of cloud accounts, containers, CI/CD and GitOps paths, edge and network controls, identity, secrets and source-control orgs."
  h1="Infrastructure security assessments that harden the whole delivery path"
  subhead="From cloud accounts to the deployment pipeline, Cyphermeister LLC finds the exposure attackers look for and helps close it."
  intro="Cyphermeister reviews how infrastructure is configured and who or what can change it, then tests the paths that look weak."
  primaryCta={{ label: 'Request an infrastructure assessment', href: '/contact' }}
/>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What is assessed</h2>
          <ul class="detail-list">
            {#each assessed as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>Method</h2>
          <ul class="detail-list">
            {#each method as item}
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
