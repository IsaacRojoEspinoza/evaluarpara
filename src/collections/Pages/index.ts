import type { CollectionConfig } from 'payload';

import { authenticated } from '../../access/authenticated';
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished';
import { Archive } from '../../blocks/ArchiveBlock/config';
import { CallToAction } from '../../blocks/CallToAction/config';
import { Content } from '../../blocks/Content/config';
import { FormBlock } from '../../blocks/Form/config';
import { MediaBlock } from '../../blocks/MediaBlock/config';
import { hero } from '@/heros/config';
import { slugField } from '@/fields/slug';
import { populatePublishedAt } from '../../hooks/populatePublishedAt';
import { generatePreviewPath } from '../../utilities/generatePreviewPath';
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage';

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields';

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: {
    singular: { es: 'Página' },
    plural: { es: 'Páginas' },
  },
  admin: {
    group: { es: 'Colecciones' },
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'pages',
          req,
        });
        return path;
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: { es: 'Título de la página' },
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: { es: 'Hero' }, // Traducción directa, ajusta si es un término específico
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: { es: 'Contenido' },
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: { es: 'Contenido' },
        },
        {
          name: 'meta',
          label: { es: 'SEO' },
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              label: { es: 'Título Meta' },
              hasGenerateFn: true,
            }),
            MetaImageField({
              label: { es: 'Imagen Meta' },
              relationTo: 'media',
            }),
            MetaDescriptionField({
              label: { es: 'Descripción Meta' },
            }),
            PreviewField({
              label: { es: 'Vista previa' },
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: { es: 'Publicado en' },
      admin: {
        position: 'sidebar',
      },
    },
    ...slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
};