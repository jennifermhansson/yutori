# User Input Sanitizers

Technical description of input sanitization in the users module.

## Overview

Sanitizers are used to clean and transform user input to ensure safety and consistency before processing or storing data.

- Location: `backend/src/modules/users/sanitizers.ts`
- Uses [validator.js](https://github.com/validatorjs/validator.js) for escaping, trimming, and normalizing input.
- Throws `ValidationError` if input cannot be sanitized.

## Main Functionality

- `sanitizeUserRequest(request, reply)`: Cleans `username` (trims and escapes) and normalizes `email` in incoming requests.
- Ensures all user input is safe for further processing and storage.

## Troubleshooting

- If input is not sanitized as expected, ensure the sanitizer is called in the route/controller.
- Confirm that validator.js is installed and imported.

## FAQ

- **Why sanitize input?**
  To prevent security issues (e.g., XSS) and ensure data consistency.

## References

- [validator.js documentation](https://github.com/validatorjs/validator.js)
