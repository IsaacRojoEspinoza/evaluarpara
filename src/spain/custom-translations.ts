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
      // ... (otras traducciones)
      metaTitle: 'Título Meta', // Para MetaTitleField
      metaImage: 'Imagen Meta', // Para MetaImageField
      metaDescription: 'Descripción Meta', // Para MetaDescriptionField
      preview: 'Vista previa', // Para PreviewField
    },
    collections: {
     pages: {
        singular: 'Página',
        plural: 'Páginas',
        group: 'Contenido',
        title: 'Título de la página',
        content: 'Contenido de la página',
        placeholder: { title: 'Introduce el título de la página' },
        hero: 'Hero', // Nueva traducción
        seo: 'SEO', // Nueva traducción
      },
      posts: {
        singular: 'Publicación',
        plural: 'Publicaciones',
        group: 'Contenido',
        title: 'Título de la publicación',
        content: 'Contenido de la publicación',
        placeholder: { title: 'Introduce el título de la publicación' },
      },
      media: {
        singular: 'Medio',
        plural: 'Medios',
        group: 'Recursos',
        image: 'Imagen',
        placeholder: { image: 'Sube una imagen' },
      },
      categories: {
        singular: 'Categoría',
        plural: 'Categorías',
        group: 'Contenido',
        name: 'Nombre de la categoría',
        placeholder: { name: 'Introduce el nombre de la categoría' },
      },
      users: {
        singular: 'Usuario',
        plural: 'Usuarios',
        group: 'Administración',
        email: 'Correo electrónico',
        password: 'Contraseña',
        name: 'Nombre',
        placeholder: {
          email: 'Introduce el correo electrónico',
          password: 'Introduce la contraseña',
          name: 'Introduce el nombre',
        },
      },
    },
    globals: {
      header: {
        label: 'Encabezado',
        navItems: 'Elementos de navegación',
        placeholder: { navItems: 'Introduce la etiqueta del elemento' },
      },
      footer: {
        label: 'Pie de página',
        links: 'Enlaces del pie de página',
        placeholder: { links: 'Introduce el enlace del pie de página' },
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