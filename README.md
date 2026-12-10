# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## reCAPTCHA v2

reCAPTCHA v2 is Google's checkbox challenge (for example, “I'm not a robot”) that helps identify automated form submissions. The checkbox returns a short-lived token; the Vercel API function verifies that token with Google using a server-only secret.

The site currently verifies the CAPTCHA only. It does not send or store form details.

To enable it:

1. Register the website in the Google reCAPTCHA Admin Console and choose **reCAPTCHA v2 → Checkbox**. Add the website's domains.
2. Set `VITE_RECAPTCHA_SITE_KEY` to the public site key in Vercel's project environment variables. This value is included in the frontend build.
3. Set `RECAPTCHA_SECRET_KEY` to the secret key in Vercel's environment variables. Keep it server-side; never add it to frontend code or commit it.
4. For local testing, put both values in `.env.local` and run the project with `vercel dev` so the `/api/verify-captcha` function is available.

`.env.example` lists the required variable names. Do not commit real keys.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
