import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const tracks = JSON.parse(await readFile('tracks.json', 'utf8'))
await mkdir('dist/music', { recursive: true })
for (const { path, id, sha } of tracks) {
  const url = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/' + path + '/' + path.split('/').pop() + '.mp3'
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(20000),
        headers: { 'User-Agent': 'PegasusHomepage/1.0 (https://github.com/Pegasus-0818/Pegasus-0818.github.io)' },
      })
      if (!response.ok) throw Error(String(response.status))
      const data = Buffer.from(await response.arrayBuffer())
      if (createHash('sha256').update(data).digest('hex').toUpperCase() !== sha)
        throw Error('Unexpected recording checksum')
      await writeFile('dist/music/' + id + '.mp3', data)
      break
    }
    catch (error) {
      console.warn(id, error.message, 'Player also supports streaming from Commons')
    }
  }
}
