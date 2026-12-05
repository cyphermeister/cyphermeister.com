<script lang="ts">
  import ServiceCard from '$lib/components/ServiceCard.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';
  import { LEAD_SERVICES, MORE_SERVICES } from '$lib/site';

  // Decorative cipher matrix for the hero visual
  const HEX = '0123456789ABCDEF';
  const CIPHER_COLS = 22;
  const CIPHER_ROWS = 11;
  const TOTAL = CIPHER_COLS * CIPHER_ROWS;

  let cipherCells = $state<string[]>(
    Array.from({ length: TOTAL }, (_, i) => HEX[(i * 7 + 3) % 16])
  );
  let tick = $state(0);

  const rowIndices = Array.from({ length: CIPHER_ROWS }, (_, i) => i);
  const colIndices = Array.from({ length: CIPHER_COLS }, (_, i) => i);

  $effect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const cellInterval = setInterval(() => {
      for (let i = 0; i < 4; i++) {
        const idx = Math.floor(Math.random() * TOTAL);
        cipherCells[idx] = HEX[Math.floor(Math.random() * 16)];
      }
    }, 120);

    const tickInterval = setInterval(() => {
      tick++;
    }, 2000);

    return () => {
      clearInterval(cellInterval);
      clearInterval(tickInterval);
    };
  });

  const engagementSteps = [
    {
      number: '01',
      title: 'Scope',
      body: 'Targets, rules of engagement, timelines and success criteria are agreed in writing before work starts. Engagements may be fixed in scope, or whatever scope the client needs.'
    },
    {
      number: '02',
      title: 'Assess',
      body: 'Manual expert testing and review, supported by custom tooling and AI-assisted analysis.'
    },
    {
      number: '03',
      title: 'Report',
      body: 'Findings ranked by exploitability and severity, each with reproduction steps, proof of impact and fix guidance. A closing report is included.'
    }
  ] as const;

  const whyItems = [
    {
      marker: '01',
      title: 'Attacker mindset',
      body: 'Cyphermeister starts from what an attacker wants and what a system lets them reach, then tests those paths: prompts, permissions, code paths, keys and cloud configuration.'
    },
    {
      marker: '02',
      title: 'Builder-led',
      body: 'Cyphermeister writes the tooling and code, not only the advice.'
    },
    {
      marker: '03',
      title: 'Evidence over opinion',
      body: 'Every finding is reproducible, with steps and proof of impact.'
    },
    {
      marker: '04',
      title: 'Findings that fit engineering sprints',
      body: 'Ranked, addressed to the owning team, written so they can become tickets.'
    }
  ] as const;

  const audienceItems = [
    'Organizations adopting or building AI: teams shipping agents, model-backed features and AI-assisted engineering workflows.',
    'Security and engineering leaders who need independent assurance across applications, infrastructure and cryptographic protocols.',
    'Teams preparing for third-party audits and customer security reviews.'
  ] as const;
</script>

<svelte:head>
  <title>Cyphermeister | AI Security, Pentesting and Security Audits</title>
  <meta
    name="description"
    content="Cyphermeister secures AI systems and the software, infrastructure and cryptography around them: hands-on assessment, red teaming and practical policy."
  />
</svelte:head>

<!-- Hero -->
<section class="hero">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <h1 class="hero-anim hero-anim-1">
          Security for the AI era, tested like an attacker
        </h1>
        <p class="hero-sub hero-anim hero-anim-2">
          Cyphermeister LLC helps organizations secure AI systems and the software, infrastructure
          and cryptography around them, through hands-on assessment, red teaming and practical
          policy.
        </p>
        <div class="hero-actions hero-anim hero-anim-3">
          <a href="/contact" class="btn-primary">Request a scoping call</a>
          <a href="/services" class="btn-secondary">Explore services</a>
        </div>
      </div>

      <div class="cipher-matrix" aria-hidden="true">
        {#each rowIndices as r}
          <div class="cipher-row">
            {#each colIndices as c}
              {@const idx = r * CIPHER_COLS + c}
              {@const isHighlight = (idx + tick) % 13 === 0 || (idx + tick * 3) % 23 === 0}
              <span class="cipher-cell" class:highlight={isHighlight}>
                {cipherCells[idx]}
              </span>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<!-- Lead services -->
<section class="home-section">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Lead services</h2>
    </ScrollReveal>
    <div class="lead-services-grid">
      {#each LEAD_SERVICES as service, i}
        <ScrollReveal delay={i * 80}>
          <ServiceCard
            number={service.number}
            title={service.name}
            description={service.summary}
            href={service.href}
            variant="lead"
          />
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>

<!-- More services -->
<section class="home-section more-services-section">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading compact-heading">More services</h2>
    </ScrollReveal>
    <div class="more-services-grid">
      {#each MORE_SERVICES as service, i}
        <ScrollReveal delay={i * 60}>
          <ServiceCard
            title={service.name}
            description={service.summary}
            href={service.href}
            variant="compact"
          />
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>

<!-- How engagements run -->
<section class="home-section bordered-section">
  <div class="container">
    <ScrollReveal>
      <div class="section-header-row">
        <h2 class="section-heading">How engagements run</h2>
        <a href="/approach" class="btn-secondary">See the approach</a>
      </div>
    </ScrollReveal>
    <ol class="steps-grid">
      {#each engagementSteps as step, i}
        <li>
          <ScrollReveal delay={i * 100}>
            <div class="step-card">
              <span class="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </ScrollReveal>
        </li>
      {/each}
    </ol>
  </div>
</section>

<!-- Why Cyphermeister -->
<section class="home-section bordered-section">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Why Cyphermeister</h2>
    </ScrollReveal>
    <div class="why-grid">
      {#each whyItems as item, i}
        <ScrollReveal delay={i * 75}>
          <div class="why-card">
            <span class="why-marker">{item.marker}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </div>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>

<!-- Who Cyphermeister works with -->
<section class="home-section bordered-section">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Who Cyphermeister works with</h2>
    </ScrollReveal>
    <ul class="audience-grid">
      {#each audienceItems as item, i}
        <li>
          <ScrollReveal delay={i * 80}>
            <div class="audience-card">
              <p>{item}</p>
            </div>
          </ScrollReveal>
        </li>
      {/each}
    </ul>
  </div>
</section>

<!-- Urgent and incident work -->
<section class="urgent-section">
  <div class="container">
    <ScrollReveal>
      <div class="urgent-banner">
        <div>
          <h2>Urgent and incident work</h2>
          <p>Urgent and incident work is accepted.</p>
        </div>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  /* Hero */
  .hero {
    min-height: 88vh;
    display: flex;
    align-items: center;
    padding: 8.5rem 0 4.5rem;
    overflow: hidden;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4rem;
    align-items: center;
  }

  .hero h1 {
    font-size: clamp(2.5rem, 5vw, var(--text-5xl));
    font-weight: 800;
    line-height: 1.06;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .hero-sub {
    font-size: var(--text-lg);
    color: var(--text-secondary);
    max-width: 560px;
    margin-bottom: 2.5rem;
    line-height: 1.7;
  }

  .hero-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .hero-anim {
    opacity: 0;
    transform: translateY(20px);
    animation: hero-enter 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .hero-anim-1 { animation-delay: 0.1s; }
  .hero-anim-2 { animation-delay: 0.22s; }
  .hero-anim-3 { animation-delay: 0.36s; }

  @keyframes hero-enter {
    to {
      opacity: 1;
      transform: none;
    }
  }

  /* Cipher matrix */
  .cipher-matrix {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    line-height: 1.8;
    color: var(--text-dim);
    user-select: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    opacity: 0;
    animation: cipher-enter 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.25s forwards;
    transform: perspective(800px) rotateY(-5deg);
    mask-image: radial-gradient(
      ellipse 85% 75% at 50% 50%,
      black 25%,
      transparent 70%
    );
    -webkit-mask-image: radial-gradient(
      ellipse 85% 75% at 50% 50%,
      black 25%,
      transparent 70%
    );
  }

  @keyframes cipher-enter {
    to {
      opacity: 1;
      transform: perspective(800px) rotateY(-5deg);
    }
  }

  .cipher-row {
    display: flex;
    gap: 0.35rem;
    white-space: nowrap;
  }

  .cipher-cell {
    width: 1.1em;
    text-align: center;
    transition: color 0.4s ease;
  }

  .cipher-cell.highlight {
    color: var(--accent);
    text-shadow: 0 0 10px var(--accent-glow);
  }

  /* Sections */
  .home-section {
    padding: 5.5rem 0;
  }

  .more-services-section {
    padding-top: 0;
  }

  .bordered-section {
    border-top: 1px solid var(--border);
  }

  .compact-heading {
    font-size: clamp(1.25rem, 2.5vw, 1.5rem);
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  }

  .section-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin-bottom: 2.5rem;
  }

  .section-header-row .section-heading {
    margin-bottom: 0;
  }

  /* Lead services: 2x2 large cards */
  .lead-services-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .lead-services-grid > :global(.reveal),
  .more-services-grid > :global(.reveal),
  .why-grid > :global(.reveal) {
    height: 100%;
  }

  /* More services: 4-column smaller row */
  .more-services-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.25rem;
  }

  /* Steps */
  .steps-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .steps-grid li > :global(.reveal) {
    height: 100%;
  }

  .step-card {
    height: 100%;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2rem;
  }

  .step-number {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--accent);
    padding: 0.25rem 0.55rem;
    border: 1px solid var(--border-accent);
    border-radius: 2px;
    margin-bottom: 1.25rem;
  }

  .step-card h3 {
    font-size: var(--text-xl);
    margin-bottom: 0.75rem;
  }

  .step-card p {
    color: var(--text-secondary);
    font-size: var(--text-sm);
    line-height: 1.7;
    margin: 0;
  }

  /* Why Cyphermeister */
  .why-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .why-card {
    height: 100%;
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
    padding: 1.75rem;
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 4px;
    transition: border-color 0.3s ease, background 0.3s ease;
  }

  .why-card:hover {
    border-color: var(--border-accent);
    background: var(--accent-subtle);
  }

  .why-marker {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--accent);
    padding: 0.3rem 0.55rem;
    border: 1px solid var(--border-accent);
    border-radius: 2px;
    flex-shrink: 0;
    line-height: 1;
  }

  .why-card h3 {
    font-size: var(--text-lg);
    margin-bottom: 0.5rem;
  }

  .why-card p {
    color: var(--text-secondary);
    font-size: var(--text-sm);
    line-height: 1.65;
    margin: 0;
  }

  /* Who Cyphermeister works with */
  .audience-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .audience-grid li > :global(.reveal) {
    height: 100%;
  }

  .audience-card {
    height: 100%;
    padding: 1.75rem;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-top: 2px solid var(--border-accent);
    border-radius: 4px;
  }

  .audience-card p {
    color: var(--text-secondary);
    font-size: var(--text-base);
    line-height: 1.7;
    margin: 0;
  }

  /* Urgent section */
  .urgent-section {
    padding: 0 0 5rem;
  }

  @media (max-width: 1024px) {
    .more-services-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .hero {
      min-height: auto;
      padding: 7.5rem 0 3.5rem;
    }

    .hero-grid {
      grid-template-columns: 1fr;
    }

    .cipher-matrix {
      display: none;
    }

    .lead-services-grid,
    .steps-grid,
    .why-grid,
    .audience-grid {
      grid-template-columns: 1fr;
    }

    .home-section {
      padding: 4rem 0;
    }
  }

  @media (max-width: 640px) {
    .more-services-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-anim,
    .cipher-matrix {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }
</style>
