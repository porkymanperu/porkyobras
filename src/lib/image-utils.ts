/**
 * Image utility functions
 */

export function optimizeImageUrl(url: string, width: number = 800, quality: number = 75): string {
  if (!url) return ''
  
  // Return original URL (can be extended with CDN/optimization in future)
  return url
}

export function generateBlurPlaceholder(width: number = 10, height: number = 10): string {
  // Simple gray blur placeholder (base64 SVG)
  // This is a 10x10 transparent gray SVG that will be blurred with CSS
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect fill="%23e5e7eb" width="${width}" height="${height}"/></svg>`
  return `data:image/svg+xml;base64,${btoa(svg)}`
}
