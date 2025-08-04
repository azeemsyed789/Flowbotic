import { App } from '@/types/app';

export const COMMUNITY_APPS: App[] = [
  {
    id: 'community-slack-bot',
    name: 'Slack Support Bot',
    description: 'Automated customer support bot that handles common questions and escalates complex issues to human agents.',
    webhookUrl: 'https://community.n8n.cloud/webhook/slack-support-bot',
    isDemo: false,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    lastRun: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    inputSchema: [
      {
        name: 'userQuery',
        type: 'textarea',
        label: 'Customer Question',
        required: true,
        placeholder: 'Enter the customer question or issue'
      },
      {
        name: 'priority',
        type: 'select',
        label: 'Priority Level',
        required: true,
        options: ['Low', 'Medium', 'High', 'Urgent']
      },
      {
        name: 'department',
        type: 'select',
        label: 'Department',
        required: false,
        options: ['Sales', 'Support', 'Technical', 'Billing']
      }
    ],
    originalWorkflow: null,
    isCommunity: true,
    author: 'SarahTech',
    downloads: 2847,
    rating: 4.8
  },
  {
    id: 'community-invoice-processor',
    name: 'Invoice Data Extractor',
    description: 'Extract key information from invoice PDFs and populate your accounting system automatically.',
    webhookUrl: 'https://community.n8n.cloud/webhook/invoice-processor',
    isDemo: false,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
    lastRun: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    inputSchema: [
      {
        name: 'invoiceFile',
        type: 'text',
        label: 'Invoice File URL',
        required: true,
        placeholder: 'https://example.com/invoice.pdf'
      },
      {
        name: 'outputFormat',
        type: 'select',
        label: 'Output Format',
        required: true,
        options: ['JSON', 'CSV', 'QuickBooks', 'Xero']
      },
      {
        name: 'extractFields',
        type: 'select',
        label: 'Fields to Extract',
        required: false,
        options: ['All Fields', 'Basic Info Only', 'Line Items Only', 'Totals Only']
      }
    ],
    originalWorkflow: null,
    isCommunity: true,
    author: 'DataFlow_Pro',
    downloads: 1923,
    rating: 4.6
  },
  {
    id: 'community-social-scheduler',
    name: 'Multi-Platform Social Scheduler',
    description: 'Schedule and post content across multiple social media platforms with optimal timing recommendations.',
    webhookUrl: 'https://community.n8n.cloud/webhook/social-scheduler',
    isDemo: false,
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(), // 21 days ago
    lastRun: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    inputSchema: [
      {
        name: 'content',
        type: 'textarea',
        label: 'Post Content',
        required: true,
        placeholder: 'Enter your social media post content'
      },
      {
        name: 'platforms',
        type: 'select',
        label: 'Target Platforms',
        required: true,
        options: ['Twitter + LinkedIn', 'Instagram + Facebook', 'All Platforms', 'Custom Selection']
      },
      {
        name: 'scheduleTime',
        type: 'text',
        label: 'Schedule Time',
        required: false,
        placeholder: 'YYYY-MM-DD HH:MM or "optimal"'
      },
      {
        name: 'includeHashtags',
        type: 'checkbox',
        label: 'Auto-generate hashtags',
        required: false
      }
    ],
    originalWorkflow: null,
    isCommunity: true,
    author: 'MarketingGuru',
    downloads: 3456,
    rating: 4.9
  },
  {
    id: 'community-expense-tracker',
    name: 'Smart Expense Tracker',
    description: 'Automatically categorize and track business expenses from receipts using AI-powered OCR.',
    webhookUrl: 'https://community.n8n.cloud/webhook/expense-tracker',
    isDemo: false,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    inputSchema: [
      {
        name: 'receiptImage',
        type: 'text',
        label: 'Receipt Image URL',
        required: true,
        placeholder: 'https://example.com/receipt.jpg'
      },
      {
        name: 'employeeName',
        type: 'text',
        label: 'Employee Name',
        required: true,
        placeholder: 'Enter employee name'
      },
      {
        name: 'expenseCategory',
        type: 'select',
        label: 'Expense Category',
        required: false,
        options: ['Auto-detect', 'Travel', 'Meals', 'Office Supplies', 'Software', 'Other']
      },
      {
        name: 'projectCode',
        type: 'text',
        label: 'Project Code',
        required: false,
        placeholder: 'Optional project code'
      }
    ],
    originalWorkflow: null,
    isCommunity: true,
    author: 'FinanceFlow',
    downloads: 1567,
    rating: 4.7
  },
  {
    id: 'community-meeting-summarizer',
    name: 'Meeting Notes Summarizer',
    description: 'Generate concise meeting summaries with action items from audio recordings or transcripts.',
    webhookUrl: 'https://community.n8n.cloud/webhook/meeting-summarizer',
    isDemo: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    lastRun: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    inputSchema: [
      {
        name: 'audioFile',
        type: 'text',
        label: 'Audio Recording URL',
        required: true,
        placeholder: 'https://example.com/meeting.mp3'
      },
      {
        name: 'meetingType',
        type: 'select',
        label: 'Meeting Type',
        required: true,
        options: ['Team Standup', 'Client Call', 'Strategy Session', 'Project Review', 'Other']
      },
      {
        name: 'participants',
        type: 'text',
        label: 'Participants',
        required: false,
        placeholder: 'Comma-separated list of participants'
      },
      {
        name: 'summaryLength',
        type: 'select',
        label: 'Summary Length',
        required: false,
        options: ['Brief', 'Detailed', 'Executive Summary']
      }
    ],
    originalWorkflow: null,
    isCommunity: true,
    author: 'ProductivityPro',
    downloads: 2234,
    rating: 4.8
  }
];