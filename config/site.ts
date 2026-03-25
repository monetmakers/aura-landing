export const siteConfig = {
  name: 'Aura',
  tagline: 'AI Customer Support',
  description: 'Build, train, and deploy custom AI customer service agents in minutes. No code required.',
  url: 'https://aura.ai',
  
  hero: {
    badge: 'Now available',
    title: 'Build AI customer support agents in minutes',
    subtitle: 'Deploy intelligent agents to WhatsApp, Messenger, and Chat. Train with your knowledge base. No coding required.',
    cta: {
      primary: { text: 'Get Started Free', href: '/auth/signup' },
      secondary: { text: 'View Demo', href: '#features' },
    },
  },

  features: [
    {
      icon: 'Zap',
      title: 'Agent Builder',
      description: 'Visual, no-code interface to create and configure your AI agents. Customize behavior, tone, and responses in minutes.',
    },
    {
      icon: 'MessageSquare',
      title: 'Multi-Channel',
      description: 'Deploy your agents to WhatsApp, Messenger, Instagram, and custom chat integrations. One agent, all channels.',
    },
    {
      icon: 'Book',
      title: 'Knowledge Base',
      description: 'Train your agents on your documentation, FAQs, and policies. Automatic context retrieval for accurate responses.',
    },
    {
      icon: 'TrendingUp',
      title: 'Analytics',
      description: 'Track conversations, resolution rates, and user satisfaction. Get insights to improve your agents.',
    },
    {
      icon: 'Code',
      title: 'API Integration',
      description: 'Connect to your CRM, helpdesk, and databases. Custom webhooks for seamless workflows.',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Ready',
      description: 'SOC 2 compliance, role-based access, audit logs, and enterprise support. Scale with confidence.',
    },
  ],

  howItWorks: [
    {
      step: '1',
      title: 'Create Your Agent',
      description: 'Set up your agent with a name, personality, and initial instructions. Takes less than 5 minutes.',
    },
    {
      step: '2',
      title: 'Train with Knowledge',
      description: 'Upload documents, FAQs, and policies. Your agent learns from your content automatically.',
    },
    {
      step: '3',
      title: 'Deploy to Channels',
      description: 'Connect to WhatsApp, Messenger, or your own chat. Your agent is live and supporting customers instantly.',
    },
  ],

  pricing: [
    {
      name: 'Free',
      price: 0,
      period: 'per month',
      description: 'Get started with basic features',
      features: [
        'Up to 1 agent',
        '1,000 messages/month',
        'Basic analytics',
        'Email support',
        'Knowledge base (up to 10 documents)',
      ],
      cta: { text: 'Get Started', href: '/auth/signup' },
      popular: false,
    },
    {
      name: 'Pro',
      price: 29,
      period: 'per month',
      description: 'Everything you need to scale',
      features: [
        'Unlimited agents',
        '100,000 messages/month',
        'Advanced analytics',
        'Priority email support',
        'Unlimited knowledge base',
        'Custom branding',
        'API access',
        'Webhook integrations',
      ],
      cta: { text: 'Start Free Trial', href: '/auth/signup' },
      popular: true,
    },
    {
      name: 'Enterprise',
      price: null,
      period: 'custom',
      description: 'Custom solution for your business',
      features: [
        'Everything in Pro',
        'Unlimited messages',
        'Dedicated support',
        'SLA guarantee',
        'Custom integrations',
        'On-premise deployment',
        'Advanced security',
        'Training & onboarding',
      ],
      cta: { text: 'Contact Sales', href: '/contact' },
      popular: false,
    },
  ],

  faq: [
    {
      q: 'How long does it take to set up an agent?',
      a: 'You can create and deploy your first agent in under 5 minutes. Just provide basic information and your knowledge base, and your agent is ready to handle customer conversations.',
    },
    {
      q: 'What channels are supported?',
      a: 'We support WhatsApp, Facebook Messenger, Instagram, and custom chat integrations. More channels are coming soon. You can deploy to multiple channels simultaneously.',
    },
    {
      q: 'Can I customize how my agent responds?',
      a: 'Yes! You can define your agent\'s personality, tone, instructions, and behavior rules. You can also set up custom flows and escalation paths for complex scenarios.',
    },
    {
      q: 'What if my agent doesn\'t know the answer?',
      a: 'You control the fallback behavior. Your agent can escalate to a human agent, provide a default response, or direct users to a help page. Escalations are tracked in your dashboard.',
    },
    {
      q: 'How do you handle sensitive information?',
      a: 'We\'re SOC 2 certified with enterprise-grade security. All data is encrypted in transit and at rest. You control data retention policies and can set up custom compliance workflows.',
    },
    {
      q: 'Is there a free trial?',
      a: 'Yes! Start with our Free plan and upgrade anytime. Pro plan includes a 14-day free trial. Enterprise customers can request a custom trial period.',
    },
    {
      q: 'How do I integrate with my existing tools?',
      a: 'We support REST APIs, webhooks, and pre-built integrations with popular platforms. Our API documentation is available for custom integrations.',
    },
    {
      q: 'What happens if my agent gets stuck?',
      a: 'All conversations are monitored. You can manually intervene anytime. We also provide tools to review and improve agent performance based on real conversations.',
    },
  ],

  testimonials: [
    {
      name: 'TechCorp',
      logo: '💻',
      quote: 'Reduced support costs by 60% in the first month.',
    },
    {
      name: 'RetailCo',
      logo: '🛍️',
      quote: 'Agents handle 80% of customer inquiries automatically.',
    },
    {
      name: 'StartupHub',
      logo: '🚀',
      quote: 'Most straightforward AI agent platform we\'ve used.',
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
