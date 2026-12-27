import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <article className="article">
      <div className="eyebrow">DESIGN PATTERNS NOTEBOOK</div>
      <h1>Master design patterns with Java.</h1>
      <p className="lead">Learn reusable solutions to common software problems through clear explanations and practical Java examples.</p>
      <div className="callout"><strong>Learn by building.</strong> Study each pattern, inspect the Java implementation, and apply it to a real scenario.</div>
      <h2>Where to start</h2>
      <p>Begin with object-oriented design principles, then explore creational, structural, and behavioral patterns. The sidebar organizes topics as you expand the notebook.</p>
      <Link className="primary-link" to="/fundamentos/primeiro-programa">Open the first lesson <span>→</span></Link>
      <h2>How the lessons work</h2>
      <ol>
        <li>Understand the problem the pattern solves.</li>
        <li>Explore the pattern's structure and class relationships.</li>
        <li>Study the Java example and identify each participating role.</li>
        <li>Try the pattern in a small project and compare alternative approaches.</li>
      </ol>
    </article>
  )
}
