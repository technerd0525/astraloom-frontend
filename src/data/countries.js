const names = new Intl.DisplayNames(['en'], { type: 'region' })

const found = []
for (let first = 65; first <= 90; first += 1) {
  for (let second = 65; second <= 90; second += 1) {
    const code = String.fromCharCode(first) + String.fromCharCode(second)
    const name = names.of(code)
    if (name && name !== code) found.push(name)
  }
}

export const countries = [...new Set(found)].sort((a, b) => a.localeCompare(b))

export const countrySet = new Set(countries.map((name) => name.toLowerCase()))
