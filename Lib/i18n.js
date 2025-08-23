import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import esTranslations from '../locales/es.json'; // Asegúrate de crear este archivo con las traducciones

i18next
  .use(initReactI18next)
  .init({
    lng: 'es', // Idioma predeterminado: español
    fallbackLng: 'es', // Idioma de respaldo: español
    resources: {
      es: {
        translation: esTranslations, // Traducciones en español
      },
    },
  });

export default i18next;