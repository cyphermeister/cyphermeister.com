<script lang="ts">
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const reportItems = [
    'Findings ranked by exploitability and severity.',
    'Reproduction steps, proof of impact and fix guidance for each finding.',
    'An executive summary for leadership.',
    'A closing report.'
  ] as const;

  const principles = [
    'Human attention on the highest-value findings.',
    'Confidentiality and minimal data handling by default.'
  ] as const;
</script>

<svelte:head>
  <title>Approach | Cyphermeister</title>
  <meta
    name="description"
    content="How Cyphermeister works: written scope, manual assessment supported by custom tooling, and reproducible findings ranked by exploitability."
  />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <h1>How engagements run: scoped and evidenced</h1>
      <p class="page-sub">
        Every engagement follows the same discipline so results are comparable, reproducible and
        easy to act on.
      </p>
      <div class="page-actions">
        <a href="/contact" class="btn-primary">Request a scoping call</a>
      </div>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <div class="phases-stack">
      <ScrollReveal>
        <div class="phase-card">
          <span class="phase-num">01</span>
          <div class="phase-body">
            <h2>1. Scope</h2>
            <p>
              Targets, rules of engagement, timelines and success criteria are agreed in writing.
              Engagements may be fixed in scope, or whatever scope the client needs.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div class="phase-card">
          <span class="phase-num">02</span>
          <div class="phase-body">
            <h2>2. Assess</h2>
            <p>
              Manual expert testing and review, supported by custom tooling and AI-assisted
              analysis. Tooling handles coverage and repetition. People judge what is exploitable.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <div class="phase-card">
          <span class="phase-num">03</span>
          <div class="phase-body">
            <h2>3. Report</h2>
            <ul class="detail-list">
              {#each reportItems as item}
                <li>{item}</li>
              {/each}
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <div class="detail-card principles-card">
        <h2>Principles</h2>
        <ul class="detail-list">
          {#each principles as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  .phases-stack {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    max-width: 860px;
  }

  .phase-card {
    display: flex;
    gap: 1.75rem;
    align-items: flex-start;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2rem;
  }

  .phase-num {
    font-family: var(--font-mono);
    font-size: var(--text-xl);
    font-weight: 700;
    color: var(--accent);
    opacity: 0.55;
    line-height: 1.2;
    flex-shrink: 0;
  }

  .phase-body h2 {
    font-size: var(--text-2xl);
    margin-bottom: 0.9rem;
  }

  .phase-body p {
    color: var(--text-secondary);
    font-size: var(--text-base);
    line-height: 1.75;
    margin: 0;
  }

  .principles-card {
    max-width: 860px;
  }

  @media (max-width: 640px) {
    .phase-card {
      flex-direction: column;
      gap: 0.75rem;
      padding: 1.5rem;
    }
  }
</style>
