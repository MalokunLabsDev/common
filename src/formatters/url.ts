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

export function getDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function updateQueryParam(
  url: string,
  key: string,
  value: string
): string {
  const urlObj = new URL(url);
  urlObj.searchParams.set(key, value);
  return urlObj.toString();
}

export function removeQueryParam(url: string, key: string): string {
  const urlObj = new URL(url);
  urlObj.searchParams.delete(key);
  return urlObj.toString();
}

export function getFileExtension(url: string): string {
  const pathname = url.includes('://') ? new URL(url).pathname : url;
  const lastDot = pathname.lastIndexOf('.');
  return lastDot > 0 ? pathname.slice(lastDot + 1).toLowerCase() : '';
}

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
