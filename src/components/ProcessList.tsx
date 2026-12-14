import { process } from '../data/content'
import Reveal from './Reveal'

export default function ProcessList() {
  return (
    <ol className="process">
      {process.map((s, i) => (
        <li key={s.n}>
          <Reveal delay={i * 0.08}>
            <span className="process__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
