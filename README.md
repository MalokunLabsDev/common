# @malokunlabs/common

A professional TypeScript utility library for Malokunlabs projects. This package provides reusable formatters and helper functions that can be used across JavaScript and TypeScript codebases.

## Installation

```bash
npm install @malokunlabs/common
```



```javascript
import * as common from '@malokunlabs/common';


const formatted = common.formatCurrency(1234.56);
const slug = common.slugify('Hello World');
```

### Import Specific Utilities

```javascript
import { formatCurrency, slugify, isValidEmail } from '@malokunlabs/common';

const price = formatCurrency(1234.56); 
const url = slugify('Hello World'); 
const valid = isValidEmail('user@example.com'); 
```

### Import by Category

```javascript

import * as currency from '@malokunlabs/common/currency';
currency.formatCurrency(1000); 
currency.formatCompactCurrency(1500000); 


import * as text from '@malokunlabs/common/text';
text.capitalize('hello'); 
text.slugify('My Blog Post'); 
text.truncate('Long text...', 10); 


import * as url from '@malokunlabs/common/url';
url.buildUrl('https:
url.getDomain('https:


import * as array from '@malokunlabs/common/array';
array.unique([1, 2, 2, 3]); 
array.chunk([1, 2, 3, 4], 2); 


import * as object from '@malokunlabs/common/object';
object.pick({ a: 1, b: 2, c: 3 }, ['a', 'b']); 
object.deepClone({ nested: { value: 1 } });


import * as date from '@malokunlabs/common/date';
date.formatDate(new Date(), 'en-US'); 
date.getRelativeTime(new Date()); 


import * as validation from '@malokunlabs/common/validation';
validation.isValidEmail('test@example.com'); 
validation.isValidPhone('+1234567890'); 


import * as helpers from '@malokunlabs/common/helpers';
helpers.sleep(1000); 
helpers.uuid(); 
helpers.debounce(fn, 300); 
```

## API Reference

### Currency Formatters

- `formatCurrency(amount, options?)` - Format number as currency
- `formatCompactCurrency(amount, options?)` - Format as compact currency ($1.5K)
- `parseCurrency(string)` - Parse currency string to number
- `formatNumber(num, locale?)` - Format number with separators

### Text Formatters

- `capitalize(str)` - Capitalize first letter
- `titleCase(str)` - Title case transformation
- `camelCase(str)` - Convert to camelCase
- `snakeCase(str)` - Convert to snake_case
- `kebabCase(str)` - Convert to kebab-case
- `truncate(str, maxLength, suffix?)` - Truncate with ellipsis
- `slugify(str)` - Create URL-friendly slug
- `pluralize(word, count, plural?)` - Pluralize words
- `stripHtml(html)` - Remove HTML tags
- `mask(str, visibleChars?, maskChar?)` - Mask sensitive data
- `cleanWhitespace(str)` - Remove extra whitespace

### URL Utilities

- `buildUrl(baseUrl, params)` - Build URL with query parameters
- `parseQueryString(query)` - Parse query string to object
- `getDomain(url)` - Extract domain from URL
- `isValidUrl(url)` - Validate URL format
- `updateQueryParam(url, key, value)` - Update query parameter
- `removeQueryParam(url, key)` - Remove query parameter
- `getFileExtension(url)` - Get file extension from URL
- `normalizeUrl(url, options?)` - Normalize URL format

### Array Utilities

- `unique(arr)` - Remove duplicates
- `chunk(arr, size)` - Split into chunks
- `shuffle(arr)` - Randomly shuffle array
- `sample(arr)` - Get random element
- `flatten(arr)` - Flatten nested arrays
- `groupBy(arr, key)` - Group elements by key
- `sortBy(arr, key, order?)` - Sort by key

### Object Utilities

- `deepClone(obj)` - Deep clone object
- `pick(obj, keys)` - Pick specific keys
- `omit(obj, keys)` - Omit specific keys
- `isEmpty(obj)` - Check if object is empty
- `deepMerge(target, source)` - Deep merge objects
- `get(obj, path, default?)` - Get nested property
- `set(obj, path, value)` - Set nested property

### Date Utilities

- `formatDate(date, locale?, options?)` - Format date
- `getRelativeTime(date, baseDate?)` - Get relative time string
- `isToday(date)` - Check if date is today
- `isPast(date)` - Check if date is in past
- `isFuture(date)` - Check if date is in future
- `addDays(date, days)` - Add days to date
- `startOfDay(date)` - Get start of day
- `endOfDay(date)` - Get end of day
- `diffInDays(date1, date2)` - Get difference in days

### Validation Utilities

- `isValidEmail(email)` - Validate email address
- `isValidPhone(phone)` - Validate phone number
- `isValidCreditCard(card)` - Validate credit card (Luhn algorithm)
- `isValidPostalCode(code, country?)` - Validate postal code
- `validatePassword(password, options?)` - Validate password strength
- `isValidHexColor(color)` - Validate hex color code
- `isValidIPv4(ip)` - Validate IPv4 address

### Helper Functions

- `sleep(ms)` - Async delay
- `debounce(fn, wait)` - Debounce function calls
- `throttle(fn, limit)` - Throttle function calls
- `retry(fn, options?)` - Retry with exponential backoff
- `randomString(length, chars?)` - Generate random string
- `uuid()` - Generate UUID v4
- `clamp(value, min, max)` - Clamp number between min/max
- `formatBytes(bytes, decimals?)` - Format bytes to human readable
- `hashCode(str)` - Generate hash code from string
- `isNumeric(value)` - Check if value is numeric
- `roundTo(value, decimals)` - Round to decimal places

## Development

```bash
# Build the library
npm run build

# Build in watch mode
npm run dev

# Type check
npm run type-check
```
