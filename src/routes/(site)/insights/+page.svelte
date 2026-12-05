<script lang="ts">
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';
  import { ALL_SERVICES } from '$lib/site';

  const topics = [
    {
      title: 'Threat modeling an AI agent that can call your tools',
      tag: 'AI Security',
      summary: 'Map what the agent can read, call and change, and who can steer it.'
    },
    {
      title: 'What a repeatable AI red team harness looks like',
      tag: 'AI Red Team Harnesses',
      summary: 'A high-level look at the product, not a delivery guide.'
    },
    {
      title: 'AI code review: where it helps and where a human is still required',
      tag: 'Application Security',
      summary: 'What to hand to automated review and what stays with a reviewer.'
    },
    {
      title: 'A one-page AI acceptable-use policy engineers will follow',
      tag: 'Enterprise AI Security Policy & Process',
      summary: 'What goes on the page and what to leave out.'
    },
    {
      title: 'Hardening a CI/CD and GitOps path: a checklist',
      tag: 'InfraSec Assessment',
      summary: 'Deploy keys, pipeline permissions, source-control settings and audit logs.'
    }
  ] as const;
</script>

<svelte:head>
  <title>Security Insights | Cyphermeister</title>
  <meta
    name="description"
    content="Practical writing on AI security and secure engineering: agent threat modeling, red team harnesses, AI code review, AI policy and CI/CD hardening."
  />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <h1>Practical writing on AI security and secure engineering</h1>
      <p class="page-sub">Short, technical posts on problems that assessments keep finding.</p>
      <div class="page-actions">
        <a href="/contact" class="btn-primary">Request a scoping call</a>
      </div>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Topics</h2>
    </ScrollReveal>
    <div class="topics-list">
      {#each topics as topic, i}
        <ScrollReveal delay={i * 70}>
          <article class="topic-card">
            <span class="topic-tag">{topic.tag}</span>
            <h3>{topic.title}</h3>
            <p>{topic.summary}</p>
          </article>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Topic filter</h2>
      <ul class="tag-list">
        {#each ALL_SERVICES as service}
          <li class="tag-chip">{service.name}</li>
        {/each}
      </ul>
    </ScrollReveal>
  </div>
</section>

<style>
  .topics-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .topics-list > :global(.reveal) {
    height: 100%;
  }

  .topic-card {
    height: 100%;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
  }

  .topic-tag {
    align-self: flex-start;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent);
    padding: 0.25rem 0.6rem;
    border: 1px solid var(--border-accent);
    background: var(--accent-subtle);
    border-radius: 2px;
    margin-bottom: 1.15rem;
    letter-spacing: 0.03em;
  }

  .topic-card h3 {
    font-size: var(--text-xl);
    line-height: 1.3;
    margin-bottom: 0.75rem;
  }

  .topic-card p {
    color: var(--text-secondary);
    font-size: var(--text-sm);
    line-height: 1.7;
    margin: 0;
  }

  .tag-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .tag-chip {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-secondary);
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: 3px;
    padding: 0.5rem 0.9rem;
    letter-spacing: 0.02em;
  }

  @media (max-width: 900px) {
    .topics-list {
      grid-template-columns: 1fr;
    }
  }
</style>
