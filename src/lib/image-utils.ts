/**
 * Image optimization utilities for Vercel Image Optimization
 */

export function optimizeImageUrl(url: string, width: number = 800, quality: number = 75): string {
  if (!url) return ''
  
  // Use Vercel Image Optimization
  // Only works in production when deployed on Vercel
  try {
    const encodedUrl = encodeURIComponent(url)
    return `https://vercel.com/_next/image?url=${encodedUrl}&w=${width}&q=${quality}`
  } catch (error) {
    console.error('Error optimizing image URL:', error)
    return url
  }
}

export function generateBlurPlaceholder(width: number = 10, height: number = 10): string {
  // Simple gray blur placeholder (base64 SVG)
  // This is a 10x10 transparent gray SVG that will be blurred with CSS
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect fill="%23e5e7eb" width="${width}" height="${height}"/></svg>`
  return `data:image/svg+xml;base64,${btoa(svg)}`
}
