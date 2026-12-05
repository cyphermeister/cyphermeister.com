<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const delivered = [
    'AI acceptable-use and data-handling policies.',
    'An intake and approval process for new AI tools, models and features.',
    'AI risk assessment templates and a review cadence.',
    'Incident response playbooks for AI-related events.',
    'Audit evidence and reporting for leadership.'
  ] as const;

  const steps = [
    'Interview stakeholders across engineering, product and security.',
    'Draft, test with real use cases, and refine.',
    'Hand over with training and a lightweight review cycle.'
  ] as const;
</script>

<ServicePageHero
  title="Enterprise AI Security Policy and Governance | Cyphermeister"
  description="AI acceptable-use and data-handling policies, intake and approval, risk templates, incident playbooks and audit evidence, tested on real use cases."
  h1="AI security policy and process your teams will actually follow"
  subhead="Cyphermeister LLC turns AI risk into short policies, clear approval paths and repeatable processes that scale across the organization."
  intro="Cyphermeister writes short policies and working processes, then tests them against real use cases before handover."
  primaryCta={{ label: 'Build an AI security program', href: '/contact' }}
  secondaryCta={{ label: 'Request a policy review', href: '/contact' }}
/>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What is delivered</h2>
          <ul class="detail-list">
            {#each delivered as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>How it works</h2>
          <ol class="ordered-steps">
            {#each steps as step}
              <li><span>{step}</span></li>
            {/each}
          </ol>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
