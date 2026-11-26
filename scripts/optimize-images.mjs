import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const imageDirectory = path.resolve('public/images')

const files = (await readdir(imageDirectory))
  .filter(file => /\.jpg$/i.test(file))

if (files.length !== 12) {
  throw new Error(`Expected 12 source images, found ${files.length}`)
}

let originalBytes = 0
let optimizedBytes = 0

for (const file of files) {
  const input = path.join(imageDirectory, file)
  const name = path.parse(file).name

  originalBytes += (await stat(input)).size

  for (const width of [400, 480, 600, 800, 1000]) {
    const output = path.join(
      imageDirectory,
      `${name}-${width}.webp`
    )

    await sharp(input)
      .resize({
        width,
        withoutEnlargement: true,
      })
      .webp({ quality: width <= 600 ? 55 : width === 800 ? 60 : 75, effort: 6 })
      .toFile(output)

    const bytes = (await stat(output)).size

    if (width === 1000) {
      optimizedBytes += bytes
    }

    console.log(`${name}-${width}.webp: ${(bytes / 1024).toFixed(1)} KB`)
  }
}

const reduction =
  (1 - optimizedBytes / originalBytes) * 100

console.log('')
console.log(`Original JPEG: ${(originalBytes / 1024).toFixed(1)} KB`)
console.log(`Full-size WebP: ${(optimizedBytes / 1024).toFixed(1)} KB`)
console.log(`Full-size reduction: ${reduction.toFixed(1)}%`)





