/**
 * Text formatting utilities
 */

/**
 * Capitalize the first letter of a string
 * @param str - Input string
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Capitalize the first letter of each word
 * @param str - Input string
 * @returns Title-cased string
 */
export function titleCase(str: string): string {
  if (!str) return str;
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Convert string to camelCase
 * @param str - Input string
 * @returns camelCase string
 */
export function camelCase(str: string): string {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
      index === 0 ? word.toLowerCase() : word.toUpperCase()
    )
    .replace(/\s+/g, '');
}

/**
 * Convert string to snake_case
 * @param str - Input string
 * @returns snake_case string
 */
export function snakeCase(str: string): string {
  return str
    .replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('_');
}

/**
 * Convert string to kebab-case
 * @param str - Input string
 * @returns kebab-case string
 */
export function kebabCase(str: string): string {
  return str
    .replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('-');
}

/**
 * Truncate string to specified length with ellipsis
 * @param str - Input string
 * @param maxLength - Maximum length
 * @param suffix - Suffix to append (default: '...')
 * @returns Truncated string
 */
export function truncate(
  str: string,
  maxLength: number,
  suffix: string = '...'
): string {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Remove extra whitespace from string
 * @param str - Input string
 * @returns Cleaned string
 */
export function cleanWhitespace(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

/**
 * Slugify a string for URLs
 * @param str - Input string
 * @returns URL-friendly slug
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Pluralize a word based on count
 * @param word - Word to pluralize
 * @param count - Count to determine plural
 * @param plural - Custom plural form (optional)
 * @returns Pluralized word
 */
export function pluralize(
  word: string,
  count: number,
  plural?: string
): string {
  if (count === 1) return word;
  return plural || word + 's';
}

/**
 * Strip HTML tags from string
 * @param html - HTML string
 * @returns Plain text
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

/**
 * Mask sensitive information (e.g., credit card, email)
 * @param str - Input string
 * @param visibleChars - Number of visible characters at start and end
 * @param maskChar - Character to use for masking
 * @returns Masked string
 */
export function mask(
  str: string,
  visibleChars: number = 4,
  maskChar: string = '*'
): string {
  if (!str || str.length <= visibleChars * 2) return str;
  const start = str.slice(0, visibleChars);
  const end = str.slice(-visibleChars);
  const middle = maskChar.repeat(str.length - visibleChars * 2);
  return start + middle + end;
}
