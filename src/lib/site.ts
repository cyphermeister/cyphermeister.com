export interface ServiceItem {
	slug: string;
	number: string;
	name: string;
	href: string;
	tier: 'lead' | 'more';
	summary: string;
}

export const SITE = {
	shortName: 'Cyphermeister',
	legalName: 'Cyphermeister LLC',
	contactEmail: 'contact@cyphermeister.com',
	headerCta: {
		label: 'Request a scoping call',
		href: '/contact'
	},
	closingBand: {
		headline: 'Tell Cyphermeister what needs securing.',
		line: 'Describe the system and the timeline. Engagements start with scope.',
		ctaLabel: 'Request a scoping call',
		ctaHref: '/contact'
	}
} as const;

export const LEAD_SERVICES: readonly ServiceItem[] = [
	{
		slug: 'ai-security',
		number: '01',
		name: 'AI Security',
		href: '/services/ai-security',
		tier: 'lead',
		summary:
			'Cyphermeister LLC designs and tests controls for the AI systems, agents and integrations an organization builds or adopts. Coverage runs from model and prompt risks to the tools, data and services those systems can reach.'
	},
	{
		slug: 'ai-red-team-harnesses',
		number: '02',
		name: 'AI Red Team Harnesses',
		href: '/services/ai-red-team-harnesses',
		tier: 'lead',
		summary:
			'Cyphermeister LLC offers custom, repeatable AI red team harnesses that probe AI systems and code. Human reviewers stay on the highest-value findings.'
	},
	{
		slug: 'pentesting',
		number: '03',
		name: 'Pentesting',
		href: '/services/pentesting',
		tier: 'lead',
		summary:
			'Hands-on testing of applications, APIs, cloud and networks, with findings ranked by exploitability and real impact. Cyphermeister LLC reports what an attacker can actually do, in terms engineers can act on.'
	},
	{
		slug: 'security-audits',
		number: '04',
		name: 'Security Audits',
		href: '/services/security-audits',
		tier: 'lead',
		summary:
			'Independent reviews of code, architecture and configuration that find what scanners miss, with a prioritized remediation plan. Manual review is backed by AI-assisted analysis, clear remediation steps and a closing report.'
	}
] as const;

export const MORE_SERVICES: readonly ServiceItem[] = [
	{
		slug: 'cryptographic-protocol-assessment',
		number: '05',
		name: 'Cryptographic Protocol Assessment',
		href: '/services/cryptographic-protocol-assessment',
		tier: 'more',
		summary:
			'Review of cryptographic protocols, key management and signing flows, from threat model through implementation.'
	},
	{
		slug: 'appsec',
		number: '06',
		name: 'Application Security (AppSec)',
		href: '/services/appsec',
		tier: 'more',
		summary:
			'Threat modeling, secure design review and AI-assisted code review, moved into how engineers build and ship.'
	},
	{
		slug: 'infrasec-assessment',
		number: '07',
		name: 'InfraSec Assessment',
		href: '/services/infrasec-assessment',
		tier: 'more',
		summary:
			'Hardening reviews of cloud accounts, containers, CI/CD and GitOps paths, identity, secrets and source-control orgs.'
	},
	{
		slug: 'ai-security-policy-process',
		number: '08',
		name: 'Enterprise AI Security Policy & Process',
		href: '/services/ai-security-policy-process',
		tier: 'more',
		summary: 'Practical policies, governance and operating processes for adopting AI securely.'
	}
] as const;

export const ALL_SERVICES: readonly ServiceItem[] = [...LEAD_SERVICES, ...MORE_SERVICES];

export const TOP_NAV_LINKS = [
	{ label: 'Approach', href: '/approach' },
	{ label: 'Insights', href: '/insights' },
	{ label: 'About', href: '/about' }
] as const;
