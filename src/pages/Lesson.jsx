import { Link, useLocation } from 'react-router-dom'
import { lessonContent } from '../data/lessons.js'
import CodeBlock from '../components/CodeBlock.jsx'

const lessonImages = import.meta.glob('../assets/images/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function Lesson() {
  const location = useLocation()
  const key = location.pathname.replace(/^\//, '')
  const lesson = lessonContent[key]

  if (!lesson) {
    return (
      <article className="article">
        <div className="eyebrow">LESSON IN PROGRESS</div>
        <h1>This page is ready for your notes.</h1>
        <p className="lead">Add content to <code>src/data/lessons.js</code> to start filling it out.</p>
        <Link className="text-link" to="/">← Back to home</Link>
      </article>
    )
  }

  // Converts URLs in text into links.
  // Example: "Visit https://example.com for more information." → <a href="https://example.com">https://example.com</a>
  const identifyAnchorAndAddTag = (text) => {
    const urlPattern = /(https?:\/\/[^\s<]+|(?:www\.)?[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+(?:\/[^\s<]*)?)/gi

    return String(text).split(urlPattern).map((part, index) => {
      if (!urlPattern.test(part)) return part

      const punctuation = part.match(/[.,!?;:)\]}]+$/)?.[0] ?? ''
      const url = punctuation ? part.slice(0, -punctuation.length) : part
      const href = /^https?:\/\//i.test(url) ? url : `https://${url}`

      return (
        <span key={`${url}-${index}`}>
          <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{url}</a>{punctuation}
        </span>
      )
    })
  }

  return (
    <article className="article">
      <div className="eyebrow">JAVA LESSON</div>
      <h1>{lesson.title}</h1>
      {lesson.description && <p className="lead">{lesson.description}</p>}
      {lesson.sections?.map((section, i) => (
        <section key={section?.heading ?? i}>
          {section?.heading && <h2>{section.heading}</h2>}

          {section?.text && <p>{identifyAnchorAndAddTag(section.text)}</p>}

          {section?.image && (
            <img src={lessonImages[`../assets/images/${section.image.split(/[\\/]/).pop()}`]} alt={section.heading} className="lesson-image" />
          )}

          {section?.code && (
            <CodeBlock code={section.code} language={section?.language ?? "java"} />
          )}
        </section>
      ))}
      {lesson.code && <CodeBlock code={lesson.code} language="java" />}
      <p className="lesson-hint">Tip: use the “Copy” button to take the example into your editor.</p>
    </article>
  )
}
