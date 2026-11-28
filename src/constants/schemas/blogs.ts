import { BLOGS_SCHEMA as EN_SCHEMA } from './en/blogs';
import { BLOGS_SCHEMA as DE_SCHEMA } from './de/blogs';

const schemas: Record<string, Record<string, any>> = {
  en: EN_SCHEMA,
  de: DE_SCHEMA,
};

export function getBlogsSchema(locale: string = 'en'): Record<string, any> {
  return schemas[locale] || EN_SCHEMA;
}

export const BLOGS_SCHEMA = EN_SCHEMA;
