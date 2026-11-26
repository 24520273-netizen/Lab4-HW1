import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { photos } from '../src/data/photos.js'

const distDirectory = path.resolve('dist')
const htmlPath = path.join(distDirectory, 'index.html')

let html = await readFile(htmlPath, 'utf8')

const cssLinks = [
  ...html.matchAll(
    /<link\b[^>]*\brel="stylesheet"[^>]*>/gi
  ),
]

for (const match of cssLinks) {
  const tag = match[0]
  const href = tag.match(/\bhref="([^"]+)"/)?.[1]

  if (!href) {
    continue
  }

  const cssPath = path.join(
    distDirectory,
    href.replace(/^\//, '')
  )

  const css = await readFile(cssPath, 'utf8')

  html = html.replace(
    tag,
    () => `<style>${css}</style>`
  )

  console.log(`Inlined CSS: ${href}`)
}

const imageRecords = photos.map(photo => ({
  id: photo.id,
  category: photo.category,
  src: photo.src,
  thumbnail: photo.thumbnail,
  mobileSrc: photo.mobileSrc,
  mobileLargeSrc: photo.mobileLargeSrc,
  srcSet: photo.srcSet,
}))

const preloadScript = `
<script>
(function () {
  if (!/^\\/gallery\\/?$/.test(location.pathname)) return;

  const photos = ${JSON.stringify(imageRecords)};
  const params = new URLSearchParams(location.search);
  const photoId = params.get('photoId');
  const category = params.get('category');

  const selected = photos.find(photo => photo.id === photoId);
  const first = photos.find(photo => photo.category === category)
    || photos[0];

  const photo = selected || first;

  if (!photo) return;

  const sizes = selected
    ? '(max-width: 600px) calc(100vw - 24px), (max-width: 1048px) calc(100vw - 48px), 1000px'
    : '(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc((100vw - 88px) / 2), (max-width: 1240px) calc((100vw - 112px) / 3), 376px';

  const link = document.createElement('link');

  link.rel = 'preload';
  link.as = 'image';
  link.setAttribute('fetchpriority', 'high');

  if (matchMedia('(max-width: 480px)').matches) {
    link.href = photo.mobileSrc;
  } else if (matchMedia('(max-width: 600px)').matches) {
    link.href = photo.mobileLargeSrc;
  } else if ('imageSrcset' in link) {
    link.imageSrcset = photo.srcSet;
    link.imageSizes = sizes;
  } else {
    link.href = selected ? photo.src : photo.thumbnail;
  }

  document.head.appendChild(link);
})();
</script>
`

const viewportPattern = /<meta\b[^>]*name="viewport"[^>]*>/i

if (!viewportPattern.test(html)) {
  throw new Error('Viewport metadata was not found')
}

html = html.replace(
  viewportPattern,
  tag => `${tag}${preloadScript}`
)

await writeFile(htmlPath, html, 'utf8')

console.log('Responsive image preload injected successfully.')
console.log('Production HTML optimization completed.')


