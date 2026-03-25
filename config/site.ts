export const siteConfig = {
  name: 'Aura',
  tagline: 'AI Customer Support',
  description: 'Build, train, and deploy custom AI customer service agents in minutes. No code required.',
  url: 'https://aura.ai',
  
  hero: {
    badge: 'Now available',
    title: 'Deploy AI customer support agents in minutes',
    subtitle: 'Build, train, and deploy intelligent customer service agents. Multi-channel support for WhatsApp, Facebook, and more. No coding required.',
    cta: {
      primary: { text: 'Get Started Free', href: '/auth/signup' },
      secondary: { text: 'View Demo', href: '#features' },
    },
  },

  features: [
    {
      icon: 'Zap',
      title: 'No-Code Agent Builder',
      description: 'Create AI agents without writing code. Visual interface to configure behavior, personality, and brand voice in minutes.',
    },
    {
      icon: 'MessageSquare',
      title: 'Multi-Channel Deployment',
      description: 'Deploy to WhatsApp, Facebook Messenger, Instagram, and web chat. Reach customers where they already are.',
    },
    {
      icon: 'Book',
      title: 'Knowledge Base Integration',
      description: 'Train agents on your documentation, FAQs, policies, and customer data. Automatic context awareness for accurate responses.',
    },
    {
      icon: 'TrendingUp',
      title: 'Real-Time Analytics',
      description: 'Monitor conversation volume, resolution rates, customer satisfaction, and agent performance with detailed dashboards.',
    },
    {
      icon: 'Zap',
      title: 'Multiple Brand Voices',
      description: 'Create multiple unique agent personalities. Customize tone, formality level, and response style for different departments.',
    },
    {
      icon: 'Code',
      title: 'API & Integrations',
      description: 'Connect to your CRM, helpdesk, ticketing systems, and databases. Custom webhooks and REST APIs for seamless workflows.',
    },
  ],

  howItWorks: [
    {
      step: '1',
      title: 'Create & Configure',
      description: 'Set up your AI agent with a name, personality, brand voice, and knowledge base. 5-minute setup wizard included.',
    },
    {
      step: '2',
      title: 'Train Your Agent',
      description: 'Upload documents, FAQs, policies, and customer data. Your agent learns from your content and provides accurate answers.',
    },
    {
      step: '3',
      title: 'Deploy & Monitor',
      description: 'Launch to WhatsApp, Facebook, web chat, or custom channels. Monitor conversations and analytics in real-time.',
    },
  ],

  pricing: [
    {
      name: 'Starter',
      price: 19,
      period: 'per month',
      description: 'Perfect for small businesses',
      features: [
        '1,000 conversations/month',
        '1 unique brand voice',
        'Basic analytics dashboard',
        'Web & email support',
        '5-minute setup wizard',
        'Knowledge base integration',
      ],
      cta: { text: 'Get Started', href: '/auth/signup' },
      popular: false,
    },
    {
      name: 'Pro',
      price: 79,
      period: 'per month',
      description: 'For growing businesses',
      features: [
        '5,000 conversations/month',
        '3 unique brand voices',
        'Advanced analytics & insights',
        'Revenue detection & upsell insights',
        'WhatsApp & Facebook integration',
        'Priority email & chat support',
      ],
      cta: { text: 'Start Free Trial', href: '/auth/signup' },
      popular: true,
    },
    {
      name: 'Business',
      price: 199,
      period: 'per month',
      description: 'For enterprises',
      features: [
        '20,000 conversations/month',
        'Unlimited brand voices',
        'White-label options',
        'Dedicated success manager',
        'API access & custom integrations',
        'Custom AI model training',
      ],
      cta: { text: 'Contact Sales', href: '/contact' },
      popular: false,
    },
  ],

  faq: [
    {
      q: 'How long does it take to deploy my first agent?',
      a: 'You can create and deploy your first AI agent in under 5 minutes using our setup wizard. Just configure basic settings, upload your knowledge base, and your agent is live on your chosen channels.',
    },
    {
      q: 'Which channels can I deploy to?',
      a: 'Aura supports WhatsApp, Facebook Messenger, Instagram, and custom web chat integrations. You can deploy the same agent to multiple channels simultaneously and manage conversations from a unified dashboard.',
    },
    {
      q: 'Can I have multiple agents with different personalities?',
      a: 'Yes! Your plan includes multiple unique brand voices. Create different agents for different departments or use cases, each with custom personality settings, tone, and response style.',
    },
    {
      q: 'How do I train my agent with company knowledge?',
      a: 'Upload your documents, FAQs, policies, and customer data to your agent\'s knowledge base. Your agent automatically learns from this content and uses it to provide accurate, contextual answers to customer questions.',
    },
    {
      q: 'What happens if the agent can\'t answer a question?',
      a: 'You control escalation behavior. Agents can escalate to a human team member, provide a canned response, collect contact info for follow-up, or direct users to your help center. All escalations are logged for review.',
    },
    {
      q: 'How do I monitor agent performance?',
      a: 'Your dashboard shows conversation volume, resolution rates, customer satisfaction, response times, and conversation topics. Starter plan includes basic analytics, Pro includes advanced insights and revenue detection.',
    },
    {
      q: 'Can I integrate Aura with my existing tools?',
      a: 'Yes! Business plan includes API access for custom integrations with your CRM, helpdesk, ticketing system, and databases. Pre-built integrations are available for popular platforms.',
    },
    {
      q: 'How secure is customer data?',
      a: 'We use enterprise-grade encryption for data in transit and at rest. All conversations are securely stored. You maintain full control over data retention and compliance policies.',
    },
  ],

  testimonials: [
    {
      name: 'E-Commerce',
      logo: '🛍️',
      quote: 'Handle 5,000+ daily inquiries with just 2 agents',
    },
    {
      name: 'SaaS Support',
      logo: '☁️',
      quote: 'Resolved 80% of issues without human intervention',
    },
    {
      name: 'Startup',
      logo: '🚀',
      quote: 'Most intuitive platform. Live in 5 minutes.',
    },
  ],

  nav: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],

  footer: {
    company: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
    ],
    product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Security', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '#' },
    ],
    social: [
      { name: 'Twitter', href: 'https://twitter.com' },
      { name: 'GitHub', href: 'https://github.com' },
      { name: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
}
