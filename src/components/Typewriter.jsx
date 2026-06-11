import { useEffect, useState } from 'react'

// Cycles through `words`, typing and deleting each one.
export default function Typewriter({ words, typeSpeed = 90, deleteSpeed = 45, pause = 1400 }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
      return
    }

    const t = setTimeout(() => {
      setText((prev) =>
        deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      )
    }, deleting ? deleteSpeed : typeSpeed)

    return () => clearTimeout(t)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return (
    <span className="typewriter">
      {text}
      <span className="typewriter__caret">|</span>
    </span>
  )
}
