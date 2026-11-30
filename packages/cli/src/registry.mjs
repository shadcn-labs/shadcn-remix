const starterFiles = {
  globals: 'globals.css',
  button: 'button.tsx',
  input: 'input.tsx',
  label: 'label.tsx',
  card: 'card.tsx',
}

export async function loadStarterFiles(registryBase) {
  const entries = await Promise.all(
    Object.entries(starterFiles).map(async ([name, filename]) => {
      const url = new URL(`${name}.json`, registryBase)
      let response
      try {
        response = await fetch(url, { signal: AbortSignal.timeout(15_000) })
      } catch (cause) {
        throw new Error(`Could not fetch registry item ${url.href}`, { cause })
      }
      if (!response.ok) {
        throw new Error(`Could not fetch registry item ${url.href}: HTTP ${response.status}`)
      }

      let item
      try {
        item = await response.json()
      } catch (cause) {
        throw new Error(`Registry item ${url.href} is not valid JSON`, { cause })
      }
      if (item?.name !== name) {
        throw new Error(`Registry item ${url.href} must have name "${name}"`)
      }

      const target = `app/ui/${filename}`
      if (!Array.isArray(item.files) || item.files.length !== 1 || item.files[0]?.target !== target) {
        throw new Error(`Registry item ${url.href} must contain exactly one file targeting "${target}"`)
      }
      const { content } = item.files[0]
      if (typeof content !== 'string' || !content.trim()) {
        throw new Error(`Registry item ${url.href} has no content for "${target}"`)
      }
      return [filename, content]
    }),
  )

  return new Map(entries)
}
