import type { CollectionConfig } from 'payload'

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'won', 'archived'] as const

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Lead', plural: 'Leads' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'projectType', 'budget', 'status', 'createdAt'],
    group: 'Sales',
    description: 'Inquiries captured by the website leads form or POST /api/leads.',
  },
  access: {
    // Public lead capture from the website form / API. Everything else requires an admin login.
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.email && typeof data.email === 'string') data.email = data.email.trim().toLowerCase()
        if (data?.name && typeof data.name === 'string') data.name = data.name.trim()
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 200 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'company', type: 'text' },
    {
      name: 'projectType',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'General Inquiry', value: 'general' },
        { label: 'Signature 3D Website', value: 'signature-3d' },
        { label: 'Full-Stack SaaS App', value: 'saas' },
        { label: 'Client Portal & Dashboard', value: 'portal' },
        { label: 'Content / CMS Website', value: 'cms' },
        { label: 'AI + HighLevel Automation', value: 'automation' },
      ],
    },
    {
      name: 'budget',
      type: 'select',
      options: [
        { label: '$5k - $15k', value: '5-15k' },
        { label: '$15k - $30k', value: '15-30k' },
        { label: '$30k - $75k', value: '30-75k' },
        { label: '$75k+', value: '75k+' },
      ],
    },
    { name: 'message', type: 'textarea', required: true, maxLength: 5000 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      required: true,
      options: LEAD_STATUSES.map((s) => ({ label: s[0].toUpperCase() + s.slice(1), value: s })),
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea', admin: { position: 'sidebar', description: 'Internal follow-up notes' } },
    { name: 'source', type: 'text', defaultValue: 'website', admin: { position: 'sidebar' } },
  ],
  timestamps: true,
}
