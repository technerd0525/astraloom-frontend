import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { countries } from '../data/countries'

// Type to filter, then pick a country. The full name is saved only when a match is chosen.
export default function CountryInput({ id, value, onChange, invalid, describedBy }) {
  const listId = useId()
  const boxRef = useRef(null)
  const [query, setQuery] = useState(value)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (value) setQuery(value)
  }, [value])

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const starts = []
    const includes = []
    for (const name of countries) {
      const lower = name.toLowerCase()
      if (lower.startsWith(q)) starts.push(name)
      else if (lower.includes(q)) includes.push(name)
    }
    return [...starts, ...includes].slice(0, 8)
  }, [query])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    if (!open) return undefined
    function onPointer(event) {
      if (!boxRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [open])

  function choose(name) {
    onChange(name)
    setQuery(name)
    setOpen(false)
  }

  function onBlur() {
    const typed = query.trim().toLowerCase()
    const exact = countries.find((name) => name.toLowerCase() === typed)
    if (exact) choose(exact)
    else if (value && query !== value) onChange('')
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActive((index) => Math.min(index + 1, Math.max(matches.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter' && open && matches[active]) {
      event.preventDefault()
      choose(matches[active])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  const showList = open && matches.length > 0

  return (
    <div className="combo" ref={boxRef}>
      <input
        id={id}
        className="input"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete="off"
        placeholder="Start typing, then choose"
        value={query}
        onChange={(event) => {
          const next = event.target.value
          setQuery(next)
          setOpen(true)
          if (value && next !== value) onChange('')
        }}
        onFocus={() => setOpen(true)}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <ul className="combo__list" id={listId} role="listbox">
          {matches.map((name, index) => (
            <li key={name} role="presentation">
              <button
                type="button"
                role="option"
                id={`${listId}-${index}`}
                className="combo__option"
                aria-selected={index === active}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(name)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
