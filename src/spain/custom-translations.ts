// src/spain/custom-translations.ts
import { esTranslations } from '@payloadcms/translations/languages/es';
import type { NestedKeysStripped } from '@payloadcms/translations';

export const customTranslations = {
  es: {
    general: {
      welcome: '¡Bienvenido a la plataforma!',
      dashboard: 'Inicio',
      login: 'Iniciar sesión',
      logout: 'Cerrar sesión',
      myCustomKey: 'Mi traducción personalizada en español',
    },
    errors: {
      generic: 'Ocurrió un error: {{message}}',
      unauthorized: 'No autorizado. Por favor, inicia sesión.',
      notFound: 'Recurso no encontrado.',
    },
    fields: {
      metaTitle: 'Título Meta', // Para MetaTitleField
      metaImage: 'Imagen Meta', // Para MetaImageField
      metaDescription: 'Descripción Meta', // Para MetaDescriptionField
      preview: 'Vista previa', // Para PreviewField
    },
    collections: {
      pages: {
        labels: {
          singular: 'Página',
          plural: 'Páginas',
        },
        admin: {
          group: 'Contenido',
        },
      },
      posts: {
        labels: {
          singular: 'Publicación',
          plural: 'Publicaciones',
        },
        admin: {
          group: 'Contenido',
        },
      },
      media: {
        labels: {
          singular: 'Medio',
          plural: 'Medios',
        },
        admin: {
          group: 'Recursos',
        },
      },
      categories: {
        labels: {
          singular: 'Categoría',
          plural: 'Categorías',
        },
        admin: {
          group: 'Contenido',
        },
      },
      users: {
        labels: {
          singular: 'Usuario',
          plural: 'Usuarios',
        },
        admin: {
          group: 'Administración',
        },
      },
      // Traducciones para colecciones de plugins
      redirects: {
        labels: {
          singular: 'Redirección',
          plural: 'Redirecciones',
        },
      },
      forms: {
        labels: {
          singular: 'Formulario',
          plural: 'Formularios',
        },
      },
      'form-submissions': {
        labels: {
          singular: 'Envío de Formulario',
          plural: 'Envíos de Formularios',
        },
      },
      'search-results': {
        labels: {
          singular: 'Resultado de Búsqueda',
          plural: 'Resultados de Búsqueda',
        },
      },
    },
    globals: {
      header: {
        label: 'Encabezado',
      },
      footer: {
        label: 'Pie de página',
      },
    },
    components: {
      beforeLogin: {
        welcome: 'Bienvenido al sistema de gestión de contenido',
        loginPrompt: 'Por favor, inicia sesión para continuar',
      },
      beforeDashboard: {
        welcome: '¡Bienvenido al panel de administración!',
        manageContent: 'Gestiona tu contenido aquí',
      },
    },
  },
};

export type CustomTranslationsObject = typeof customTranslations.es & typeof esTranslations;
export type CustomTranslationsKeys = NestedKeysStripped<CustomTranslationsObject>;