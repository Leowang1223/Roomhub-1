export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

export function ensureSlugLength(slug: string, max = 120) {
  if (slug.length <= max) {
    return slug;
  }
  return slug.slice(0, max).replace(/-+$/g, '');
}
