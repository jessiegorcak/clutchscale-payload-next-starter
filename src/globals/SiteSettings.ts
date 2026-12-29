import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: { read: () => true },
  fields: [
    { name: 'siteName', type: 'text', defaultValue: 'ClutchScale Client Site' },
    { name: 'tagline', type: 'text', defaultValue: 'Engineered to lock in scale.' },
    { name: 'contactEmail', type: 'email' },
    { name: 'contactPhone', type: 'text' },
  ],
}
