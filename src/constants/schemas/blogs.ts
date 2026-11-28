import { BLOGS_SCHEMA as EN_SCHEMA } from './en/blogs';
import { BLOGS_SCHEMA as DE_SCHEMA } from './de/blogs';
import { BLOGS_SCHEMA as ES_SCHEMA } from './es/blogs';
import { BLOGS_SCHEMA as FR_SCHEMA } from './fr/blogs';
import { BLOGS_SCHEMA as PT_SCHEMA } from './pt/blogs';

const schemas: Record<string, Record<string, any>> = {
  en: EN_SCHEMA,
  de: DE_SCHEMA,
  es: ES_SCHEMA,
  fr: FR_SCHEMA,
  pt: PT_SCHEMA,
};

export function getBlogsSchema(locale: string = 'en'): Record<string, any> {
  return schemas[locale] || EN_SCHEMA;
}

export const BLOGS_SCHEMA = EN_SCHEMA;
