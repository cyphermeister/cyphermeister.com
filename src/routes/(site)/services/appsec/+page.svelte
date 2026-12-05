<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const offered = [
    'Threat modeling and secure design review, done with the engineers.',
    'AI-assisted and manual pull request review.',
    'Security automation and detection where off-the-shelf scanners fall short.',
    'Triage of findings by exploitability and severity, delivered into engineering sprints.'
  ] as const;

  const aims = [
    'Fewer vulnerabilities reaching production.',
    'Findings that land in the backlog, not in a PDF.',
    'Shared security context for every repository.'
  ] as const;
</script>

<ServicePageHero
  title="Application Security (AppSec) Consulting | Cyphermeister"
  description="Threat modeling, secure design review and AI-assisted code review inside the engineering workflow. Findings triaged by exploitability into sprints."
  h1="Application security that fits how your engineers ship"
  subhead="Threat modeling, secure design reviews and AI-assisted code review, embedded in the development workflow instead of bolted on at the end."
  intro="Cyphermeister LLC works inside the engineering process: design reviews with the engineers, review on pull requests, findings in the backlog."
  primaryCta={{ label: 'Plan an AppSec engagement', href: '/contact' }}
/>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What is offered</h2>
          <ul class="detail-list">
            {#each offered as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>Aims</h2>
          <ul class="detail-list">
            {#each aims as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
