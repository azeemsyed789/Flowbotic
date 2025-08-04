import { App } from '@/types/app';

export const DEMO_APPS: App[] = [
  {
    id: 'demo-lead-scoring',
    name: 'Lead Scoring Engine',
    description: 'Automatically scores leads based on engagement data and company information using multiple data sources.',
    webhookUrl: 'https://demo.n8n.example.com/webhook/lead-scoring',
    isDemo: true,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    inputSchema: [
      {
        name: 'companyName',
        type: 'text',
        label: 'Company Name',
        required: true,
        placeholder: 'Enter company name'
      },
      {
        name: 'contactEmail',
        type: 'email',
        label: 'Contact Email',
        required: true,
        placeholder: 'contact@company.com'
      },
      {
        name: 'companySize',
        type: 'select',
        label: 'Company Size',
        required: false,
        options: [
          'Startup (1-10 employees)',
          'Small (11-50 employees)',
          'Medium (51-200 employees)',
          'Large (201-1000 employees)',
          'Enterprise (1000+ employees)'
        ]
      },
      {
        name: 'industry',
        type: 'text',
        label: 'Industry',
        required: false,
        placeholder: 'e.g., Technology, Healthcare, Finance'
      },
      {
        name: 'engagementScore',
        type: 'number',
        label: 'Previous Engagement Score (0-100)',
        required: false,
        placeholder: '50'
      }
    ]
  },
  {
    id: 'demo-youtube-script',
    name: 'YouTube Script Generator',
    description: 'Generate engaging YouTube video scripts based on topic, target audience, and desired video length using AI.',
    webhookUrl: 'https://demo.n8n.example.com/webhook/youtube-script',
    isDemo: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    lastRun: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    inputSchema: [
      {
        name: 'topic',
        type: 'text',
        label: 'Video Topic',
        required: true,
        placeholder: 'Enter your video topic'
      },
      {
        name: 'audience',
        type: 'text',
        label: 'Target Audience',
        required: true,
        placeholder: 'Who is your target audience?'
      },
      {
        name: 'duration',
        type: 'select',
        label: 'Video Duration',
        required: true,
        options: ['Short (1-3 minutes)', 'Medium (5-8 minutes)', 'Long (10-15 minutes)', 'Extended (20+ minutes)']
      },
      {
        name: 'tone',
        type: 'select',
        label: 'Tone',
        required: false,
        options: ['Professional', 'Casual', 'Educational', 'Entertaining', 'Inspirational']
      }
    ]
  },
  {
    id: 'demo-cold-email',
    name: 'Cold Email Builder',
    description: 'Create personalized cold email campaigns using prospect data, company information, and customizable templates.',
    webhookUrl: 'https://demo.n8n.example.com/webhook/cold-email',
    isDemo: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    lastRun: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    inputSchema: [
      {
        name: 'prospectName',
        type: 'text',
        label: 'Prospect Name',
        required: true,
        placeholder: 'First and last name'
      },
      {
        name: 'prospectEmail',
        type: 'email',
        label: 'Prospect Email',
        required: true,
        placeholder: 'prospect@company.com'
      },
      {
        name: 'companyName',
        type: 'text',
        label: 'Company Name',
        required: true,
        placeholder: 'Prospect\'s company'
      },
      {
        name: 'template',
        type: 'select',
        label: 'Email Template',
        required: true,
        options: ['Sales Outreach', 'Partnership Proposal', 'Content Collaboration', 'Service Introduction']
      },
      {
        name: 'personalNote',
        type: 'textarea',
        label: 'Personal Note',
        required: false,
        placeholder: 'Add a personal touch to your email'
      }
    ]
  }
];
