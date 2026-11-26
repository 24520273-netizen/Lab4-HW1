import { access } from 'node:fs/promises'
import path from 'node:path'
import { photos } from '../src/data/photos.js'

const imagePaths = new Set()

for (const photo of photos) {
  imagePaths.add(photo.src)
  imagePaths.add(photo.thumbnail)
  imagePaths.add(photo.mobileSrc)
  imagePaths.add(photo.mobileLargeSrc)

  for (const candidate of photo.srcSet.split(',')) {
    imagePaths.add(candidate.trim().split(/\s+/)[0])
  }
}

let failed = 0

for (const imagePath of imagePaths) {
  try {
    if (!imagePath) {
      throw new Error('Missing image path')
    }

    await access(
      path.join('public', imagePath.replace(/^\//, ''))
    )

    console.log(`PASS: ${imagePath}`)
  } catch {
    failed++
    console.error(`FAIL: ${imagePath}`)
  }
}

console.log('')
console.log(`Total image assets: ${imagePaths.size}`)
console.log(`Passed: ${imagePaths.size - failed}`)
console.log(`Failed: ${failed}`)

if (failed > 0) {
  process.exitCode = 1
}
