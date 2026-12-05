<script lang="ts">
  import ServicePageHero from '$lib/components/ServicePageHero.svelte';
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';

  const assessed = [
    'Protocol designs and their security assumptions.',
    'Key generation, derivation, storage, rotation and recovery.',
    'Signing flows and authorization paths.',
    'Zero-knowledge proof system usage and integration.',
    'Cryptographic library use, and logging of sensitive material.'
  ] as const;

  const delivered = [
    'A threat model and assumptions document.',
    'Findings tied to specific design or code locations.',
    'Hardening recommendations and a closing report.'
  ] as const;
</script>

<ServicePageHero
  title="Cryptographic Protocol Assessment | Cyphermeister"
  description="Assessment of cryptographic protocols, key management and signing flows, from threat model to implementation, including zero-knowledge proof systems."
  h1="Rigorous assessment of cryptographic protocols and key management"
  subhead="Cyphermeister LLC reviews the design and the implementation, because a sound protocol can still fail in the code that carries it."
  intro="Cyphermeister reviews cryptographic protocols, key-management designs and signing flows, from threat model through implementation, including key derivation and zero-knowledge proof systems."
  primaryCta={{ label: 'Request a protocol assessment', href: '/contact' }}
  secondaryCta={{ label: 'Discuss a key-management design', href: '/contact' }}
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
