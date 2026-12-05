<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const covered = [
    'AI system and agent threat modeling: prompts, tools, memory and permissions.',
    'Integrations with codebases, communication systems, infrastructure, and internal and external services.',
    'Security review of AI features before they ship.',
    'Secure adoption of AI-assisted engineering workflows.',
    'Detection and audit trails for AI activity.'
  ] as const;

  const delivered = [
    'A prioritized risk register with exploitability and severity ratings.',
    'Control designs engineers can implement.',
    'Test results for the recommended controls.',
    'A closing report.'
  ] as const;

  const audience = [
    'Teams shipping AI features.',
    'Engineering leaders rolling out AI-assisted development.',
    'Security teams asked to approve AI adoption.'
  ] as const;
</script>

<ServicePageHero
  title="AI Security Consulting | Cyphermeister"
  description="Threat modeling, security review and control design for AI systems, agents and integrations. Risk register and tested controls."
  h1="Secure the AI you build and the AI you adopt"
  subhead="Cyphermeister LLC maps how AI systems, agents and tools touch code, data and infrastructure, then designs and tests the controls that keep them safe."
  intro="An AI system's risk is set by what it can read, call and change. Cyphermeister maps that reach, tests it, and designs controls engineers can implement."
  primaryCta={{ label: 'Request an AI security review', href: '/contact' }}
  secondaryCta={{ label: 'See the approach', href: '/approach' }}
/>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What is covered</h2>
          <ul class="detail-list">
            {#each covered as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>What is delivered</h2>
          <ul class="detail-list">
            {#each delivered as item}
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
      <div class="detail-card">
        <h2>Who it is for</h2>
        <ul class="detail-list">
          {#each audience as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
    </ScrollReveal>
  </div>
</section>
