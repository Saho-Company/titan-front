const files = import.meta.glob('./fonts/*.{woff2,woff,ttf}', { eager: true, query: '?url', import: 'default' })
const weights = {thin:100,ultralight:200,extralight:200,light:300,regular:400,medium:500,demibold:600,semibold:600,bold:700,extrabold:800,black:900}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop().split('.')[0].toLowerCase().replace(/[-_ ]/g,'')
  if (!name.startsWith('iransansx')) continue
  const style = name.slice('iransansx'.length)
  const weight = ['v','vf','variable'].includes(style) ? '100 900' : String(weights[style] || 400)
  document.fonts.add(new FontFace('Titan Persian', 'url("' + url + '")', {weight, display:'swap'}))
}
