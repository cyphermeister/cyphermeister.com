<script lang="ts">
  import ServiceCard from '$lib/components/ServiceCard.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';
  import { LEAD_SERVICES, MORE_SERVICES } from '$lib/site';
</script>

<svelte:head>
  <title>Security Services | Cyphermeister</title>
  <meta
    name="description"
    content="Eight security services: AI security, AI red team harnesses, pentesting, security audits, cryptographic protocol assessment, AppSec, InfraSec, AI policy."
  />
</svelte:head>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-inner">
      <h1>Eight services, one goal: systems that hold up under attack</h1>
      <p class="page-sub">
        Four lead services, and four more one click below. Pick one, or combine them into a single
        engagement.
      </p>
      <div class="page-actions">
        <a href="/contact" class="btn-primary">Request a scoping call</a>
      </div>
    </div>
  </div>
</section>

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">Lead services</h2>
    </ScrollReveal>
    <div class="lead-grid">
      {#each LEAD_SERVICES as service, i}
        <ScrollReveal delay={i * 75}>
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

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <h2 class="section-heading">More services</h2>
    </ScrollReveal>
    <div class="more-grid">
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

<section class="content-band">
  <div class="container">
    <ScrollReveal>
      <div class="guide-layout">
        <div class="guide-content">
          <h2 class="section-heading">Not sure where to start?</h2>
          <ol class="ordered-steps guide-steps">
            <li>
              <span>
                Building AI features or agents, or rolling out AI tools internally? Review a system
                or feature: <a href="/services/ai-security">AI Security</a>. Repeatable testing:
                <a href="/services/ai-red-team-harnesses">AI Red Team Harnesses</a>. Rules and an
                approval process:
                <a href="/services/ai-security-policy-process"
                  >Enterprise AI Security Policy &amp; Process</a
                >.
              </span>
            </li>
            <li>
              <span>
                Need a specific system tested or reviewed? Attack a running system:
                <a href="/services/pentesting">Pentesting</a>. Review code, architecture or
                configuration: <a href="/services/security-audits">Security Audits</a>. Protocols,
                keys or signing:
                <a href="/services/cryptographic-protocol-assessment"
                  >Cryptographic Protocol Assessment</a
                >. Cloud, CI/CD or identity:
                <a href="/services/infrasec-assessment">InfraSec Assessment</a>.
              </span>
            </li>
            <li>
              <span>
                Want security built into how a team writes and ships software?
                <a href="/services/appsec">Application Security (AppSec)</a>.
              </span>
            </li>
          </ol>
        </div>

        <aside class="unsure-card">
          <h2>Still unsure</h2>
          <p>Describe the system and Cyphermeister LLC will point to the service that fits.</p>
          <a href="/contact" class="btn-primary">Request a scoping call</a>
        </aside>
      </div>
    </ScrollReveal>
  </div>
</section>

<style>
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .more-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.25rem;
  }

  .lead-grid > :global(.reveal),
  .more-grid > :global(.reveal) {
    height: 100%;
  }

  .guide-layout {
    display: grid;
    grid-template-columns: 1.45fr 0.85fr;
    gap: 3rem;
    align-items: start;
  }

  .guide-steps li {
    color: var(--text-secondary);
    font-size: var(--text-base);
    line-height: 1.75;
  }

  .guide-steps a {
    color: var(--text-primary);
    text-decoration: underline;
    text-decoration-color: var(--border-accent);
    text-underline-offset: 3px;
  }

  .guide-steps a:hover {
    color: var(--accent-bright);
    text-decoration-color: var(--accent);
  }

  .unsure-card {
    background: var(--bg-card);
    border: 1px solid var(--border-accent);
    border-radius: 4px;
    padding: 2rem;
  }

  .unsure-card h2 {
    font-size: var(--text-xl);
    margin-bottom: 0.75rem;
  }

  .unsure-card p {
    color: var(--text-secondary);
    font-size: var(--text-base);
    line-height: 1.7;
    margin-bottom: 1.75rem;
  }

  @media (max-width: 1024px) {
    .more-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .lead-grid,
    .guide-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .more-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
