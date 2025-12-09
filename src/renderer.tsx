import { jsxRenderer } from 'hono/jsx-renderer'

/**
 * JSX Renderer with Mining Theme Setup
 * - Space Grotesk font
 * - SEO meta tags
 * - Responsive viewport
 */
export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="HR Command Center - Mining Co. Internal Portal for Recruitment & Task Monitoring" />
        <title>HR Command Center | Mining Co.</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
})
