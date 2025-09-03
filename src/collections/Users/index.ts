import type { CollectionConfig } from 'payload';

import { authenticated } from '../../access/authenticated';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: { es: 'Usuario' },
    plural: { es: 'Usuarios' }, 
  },
  admin: {
    group: { es: 'Colecciones' },
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: { es: 'Nombre' },
    },
  ],
  timestamps: true,
};