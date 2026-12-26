import { useState } from 'react'
import { aiPrompt, talkLang } from '../../core/languages/topic.js'
import { playerFor } from '../../core/resources/resource.js'
import { speechLang } from '../../core/speech/speech.js'
import SpeakButton from '../../ui/SpeakButton.jsx'
import RecordButton from '../english/RecordButton.jsx'

const DoneButton = ({ finished, onDone, children }) => !finished && <button type="button" className="btn-primary" onClick={() => onDone()}>{children}</button>

/** Short theory and the rule in the learner's own words. */
export function Card({ topic, activity, note = '', onNote, onDone, finished }) {
  const lang = speechLang(topic.language)
  return (
    <div className="lang__card">
      {activity.blocks.map((block) => (
        <section key={block.title} className="lang__block">
          <h2>{block.title}</h2>
          {block.body && <p>{block.body}</p>}
          {block.table && (
            <table>
              <thead><tr>{block.table[0].map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead>
              <tbody>
                {block.table.slice(1).map(([head, ...cells]) => (
                  <tr key={head}><th scope="row">{head}</th>{cells.map((cell) => <td key={cell} lang={lang}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
          {block.examples?.map((example) => (
            <p key={example} className="lang__example" lang={lang}><SpeakButton text={example} lang={lang} label={`Escuchar: ${example}`} /> {example}</p>
          ))}
        </section>
      ))}
      <label className="lang__field">
        <b>{activity.ask}</b>
        <textarea className="field" rows={4} defaultValue={note} onBlur={(event) => event.target.value !== note && onNote(event.target.value)} />
      </label>
      <DoneButton finished={finished} onDone={onDone}>Ya la entendí</DoneButton>
    </div>
  )
}

/** Hear the model, record yourself and compare, one sentence at a time. */
export function Lines({ topic, activity, onDone, finished }) {
  const [index, setIndex] = useState(0)
  const lang = speechLang(topic.language)
  const line = activity.lines[index]
  const last = index === activity.lines.length - 1
  if (finished) return null
  return (
    <div className="lang__card" key={index}>
      <p className="lang__muted">Frase {index + 1} de {activity.lines.length}</p>
      <p className="lang__prompt" lang={lang}><SpeakButton text={line.text} lang={lang} label="Escuchar el modelo" /> {line.text}</p>
      <p className="lang__muted">{line.es}</p>
      <p><b>Cuida esto:</b> {line.tip}</p>
      <RecordButton />
      <button type="button" className="btn-primary lang__next" onClick={() => (last ? onDone() : setIndex(index + 1))}>{last ? 'Terminar' : 'Siguiente frase'}</button>
    </div>
  )
}

/** A video or audio from another site, played here when the site allows it, with something to do while watching. */
export function Watch({ activity, onDone, finished }) {
  const player = playerFor(activity.url)
  return (
    <div className="lang__card">
      {player?.kind === 'marco' && <iframe className="lang__player" src={player.src} title={activity.title} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen />}
      {player?.kind === 'audio' && <audio className="lang__player" src={player.src} controls />}
      <p className="lang__muted">{activity.by}</p>
      <section className="lang__block">
        <h2>Mientras lo ves</h2>
        <ol>{activity.tasks.map((task) => <li key={task}>{task}</li>)}</ol>
      </section>
      <a className="btn-secondary" href={activity.url} target="_blank" rel="noreferrer">Abrir en su página</a>
      <DoneButton finished={finished} onDone={onDone}>Ya lo vi</DoneButton>
    </div>
  )
}

/** Practice in another app. Apropia cannot see that progress, so the learner marks it. */
export function Elsewhere({ activity, onDone, finished }) {
  return (
    <div className="lang__card">
      <p>{activity.intro}</p>
      <p className="lang__muted">Elige una. Tu avance queda en esa app; aquí solo marcas que ya practicaste.</p>
      <div className="lang__actions">
        {activity.links.map(({ name, url }) => <a key={name} className="btn-secondary" href={url} target="_blank" rel="noreferrer">Abrir {name}</a>)}
      </div>
      <DoneButton finished={finished} onDone={onDone}>Ya practiqué</DoneButton>
    </div>
  )
}

const MISTAKES = 3

/** What to talk about with a voice AI, the instruction to paste, and the mistakes to bring back next time. */
export function AiTalk({ topic, note, onNote, onDone, finished }) {
  const [mistakes, setMistakes] = useState(() => Array.from({ length: MISTAKES }, (_, index) => note?.[index] ?? ''))
  const [copied, setCopied] = useState('')
  const prompt = aiPrompt(topic, mistakes)
  const lang = talkLang(topic)

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied('Copiada. Pégala en el chat y abre la voz en directo.')
    } catch {
      setCopied('No se pudo copiar. Abre «Ver la instrucción» y cópiala a mano.')
    }
  }

  return (
    <div className="lang__card">
      <section className="lang__block">
        <h2>De qué vas a hablar</h2>
        <p lang={lang}>{topic.talk.scene}</p>
        <ol lang={lang}>{topic.talk.points.map((point) => <li key={point}>{point}</li>)}</ol>
      </section>
      <dl className="lang__facts">
        <div><dt>Usa</dt><dd lang={lang}>{topic.talk.focus}</dd></div>
        <div><dt>Cuida al pronunciar</dt><dd>{topic.sound.es}</dd></div>
      </dl>
      <section className="lang__block">
        <h2>Cómo hacerlo</h2>
        <ol>
          <li>Copia la instrucción y pégala en Gemini o ChatGPT.</li>
          <li>Abre la voz en directo y conversa.</li>
          <li>Di «feedback» para oír tus errores y practicar la pronunciación.</li>
        </ol>
        <div className="lang__actions">
          <button type="button" className="btn-primary" onClick={copy}>Copiar la instrucción</button>
          <a className="btn-secondary" href="https://gemini.google.com/app" target="_blank" rel="noreferrer">Abrir Gemini</a>
          <a className="btn-secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Abrir ChatGPT</a>
        </div>
        {copied && <p role="status">{copied}</p>}
        <details>
          <summary>Ver la instrucción</summary>
          <p className="lang__instruction" lang={lang}>{prompt}</p>
        </details>
      </section>
      <fieldset className="lang__field">
        <legend><b>Los errores que te marcó</b></legend>
        <p className="lang__muted">La próxima vez, la IA revisará si los repites.</p>
        {mistakes.map((value, index) => (
          <input
            key={index}
            className="field"
            lang={speechLang(topic.language)}
            aria-label={`Error ${index + 1}`}
            value={value}
            onChange={(event) => setMistakes(mistakes.map((old, i) => (i === index ? event.target.value : old)))}
            onBlur={() => onNote(mistakes)}
          />
        ))}
      </fieldset>
      <DoneButton finished={finished} onDone={onDone}>Ya conversé</DoneButton>
    </div>
  )
}

/** Tell your own story with a guide, record it and check it yourself. */
export function Mission({ topic, activity, onDone, finished }) {
  const [checked, setChecked] = useState([])
  return (
    <div className="lang__card">
      <p>{activity.intro}</p>
      <ol className="lang__steps" lang={speechLang(topic.language)}>{activity.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <RecordButton />
      <fieldset className="lang__field">
        <legend><b>Al escucharte, revisa</b></legend>
        {activity.checks.map((check) => (
          <label key={check} className="lang__check">
            <input type="checkbox" checked={checked.includes(check)} onChange={() => setChecked(checked.includes(check) ? checked.filter((item) => item !== check) : [...checked, check])} /> {check}
          </label>
        ))}
      </fieldset>
      <DoneButton finished={finished} onDone={onDone}>Ya la conté</DoneButton>
    </div>
  )
}
