/**
 * URL formatting and manipulation utilities
 */

/**
 * Build a URL with query parameters
 * @param baseUrl - Base URL
 * @param params - Query parameters object
 * @returns Complete URL with query string
 */
export function buildUrl(
  baseUrl: string,
  params: Record<string, any> = {}
): string {
  const url = new URL(baseUrl);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      if (Array.isArray(value)) {
        value.forEach((v) => url.searchParams.append(key, String(v)));
      } else {
        url.searchParams.append(key, String(value));
      }
    }
  });

  return url.toString();
}

/**
 * Parse query string into object
 * @param queryString - Query string (with or without leading ?)
 * @returns Object with query parameters
 */
export function parseQueryString(
  queryString: string
): Record<string, string | string[]> {
  const params = new URLSearchParams(queryString.replace(/^\?/, ''));
  const result: Record<string, string | string[]> = {};

  params.forEach((value, key) => {
    if (result[key]) {
      if (Array.isArray(result[key])) {
        (result[key] as string[]).push(value);
      } else {
        result[key] = [result[key] as string, value];
      }
    } else {
      result[key] = value;
    }
  });

  return result;
}

/**
 * Get domain from URL
 * @param url - Full URL
 * @returns Domain name
 */
export function getDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

/**
 * Check if URL is valid
 * @param url - URL to validate
 * @returns True if valid URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Add or update query parameter in URL
 * @param url - URL string
 * @param key - Parameter key
 * @param value - Parameter value
 * @returns Updated URL
 */
export function updateQueryParam(
  url: string,
  key: string,
  value: string
): string {
  const urlObj = new URL(url);
  urlObj.searchParams.set(key, value);
  return urlObj.toString();
}

/**
 * Remove query parameter from URL
 * @param url - URL string
 * @param key - Parameter key to remove
 * @returns Updated URL
 */
export function removeQueryParam(url: string, key: string): string {
  const urlObj = new URL(url);
  urlObj.searchParams.delete(key);
  return urlObj.toString();
}

/**
 * Get file extension from URL or filename
 * @param url - URL or filename
 * @returns File extension without dot
 */
export function getFileExtension(url: string): string {
  const pathname = url.includes('://') ? new URL(url).pathname : url;
  const lastDot = pathname.lastIndexOf('.');
  return lastDot > 0 ? pathname.slice(lastDot + 1).toLowerCase() : '';
}

/**
 * Normalize URL (remove trailing slash, convert to lowercase)
 * @param url - URL to normalize
 * @param options - Normalization options
 * @returns Normalized URL
 */
export function normalizeUrl(
  url: string,
  options: {
    removeTrailingSlash?: boolean;
    lowercase?: boolean;
  } = {}
): string {
  const { removeTrailingSlash = true, lowercase = false } = options;
  
  let normalized = url.trim();
  
  if (lowercase) {
    normalized = normalized.toLowerCase();
  }
  
  if (removeTrailingSlash && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }
  
  return normalized;
}
