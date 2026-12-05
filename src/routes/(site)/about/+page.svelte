<script lang="ts">
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const beliefs = [
    'Security is proven by testing, not by checklists.',
    'Good tooling makes expert time go further.',
    'Clear writing is part of the deliverable.'
  ] as const;

  const identity = [
    'An independent firm focused on eight services.',
    'Engineers who build the harnesses and tooling used on engagements.',
    'Academic grounding in statistics and machine learning, applied to security problems.',
    'Cyphermeister LLC has been the point of contact for multiple third-party audits.'
  ] as const;

  const working = [
    'Confidential by default.',
    'Engagements may be fixed in scope, or whatever scope the client needs, with written rules of engagement.',
    'Urgent and incident work is accepted.'
  ] as const;
</script>

<svelte:head>
  <title>About Cyphermeister LLC</title>
  <meta
    name="description"
    content="Cyphermeister LLC is an independent security firm focused on eight services. Cyphermeister builds the harnesses and tooling used on engagements."
  />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <h1>A specialist security firm for the AI era</h1>
      <p class="page-sub">
        Cyphermeister LLC pairs research-grade rigor with hands-on engineering to secure systems
        that use and depend on AI.
      </p>
      <div class="page-actions">
        <a href="/contact" class="btn-primary">Request a scoping call</a>
      </div>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <div class="detail-grid">
      <ScrollReveal>
        <div class="detail-card">
          <h2>What Cyphermeister believes</h2>
          <ul class="detail-list">
            {#each beliefs as item}
              <li>{item}</li>
            {/each}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div class="detail-card">
          <h2>What Cyphermeister LLC is</h2>
          <ul class="detail-list">
            {#each identity as item}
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
      <div class="detail-card working-card">
        <h2>Working with Cyphermeister LLC</h2>
        <ul class="detail-list">
          {#each working as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  .working-card {
    max-width: 780px;
  }
</style>
