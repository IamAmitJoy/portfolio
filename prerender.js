import fs from 'node:fs/promises'
import sharp from 'sharp'

// Resize only deployment copies. Keep the source images for future layouts.
for (const file of await fs.readdir('dist/assets', { recursive: true })) {
  if (!/\.(png|webp|jpg)$/i.test(file)) continue
  const path = 'dist/assets/' + file
  const original = await fs.readFile(path)
  const size = file === 'profile.jpg' ? 720 : 192
  const optimized = await sharp(original)
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85, force: false })
    .webp({ quality: 85, force: false })
    .png({ compressionLevel: 9, force: false })
    .toBuffer()
  if (optimized.length < original.length) await fs.writeFile(path, optimized)
}

const { render, PAGES } = await import('./dist-ssr/entry-server.js')

for (const page of PAGES) {
  const file = `${page.file}.html`
  const filePath = `dist/${file}`
  let html

  try {
    html = await fs.readFile(filePath, 'utf8')
  } catch (error) {
    throw new Error(`Could not read generated HTML file dist/${file}: ${error.message}`, { cause: error })
  }

  if (!html.includes('<!--app-html-->')) {
    throw new Error(`dist/${file} is missing the <!--app-html--> placeholder`)
  }

  html = html.replace('<!--app-html-->', () => render(page.id))
  await fs.writeFile(filePath, html)
  console.log(`Pre-rendered ${file}`)
}

await fs.rm('dist-ssr', { recursive: true, force: true })
