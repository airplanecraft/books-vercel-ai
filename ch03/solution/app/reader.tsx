// Keep the last visible text on interruption.
// Book: Chapter 3, section 3.4
// Run: node dev.mjs --port 3503
'use client'
import { useState } from 'react'
import { expected } from '../draft.ts'

function simulateFailure(): TransformStream<string,string> {
  let seen = false
  return new TransformStream({
    transform(value, controller) {
      if (seen) throw Error('Local read failure')
      seen = true
      controller.enqueue(value)
    },
    flush() {
      throw Error('Local read failure')
    }
  })
}

export default function Reader() {
  const [mode,setMode] = useState('normal')
  const [status,setStatus] = useState('Ready')
  const [text,setText] = useState('')
  const [active,setActive] = useState<AbortController>()
  const [id,setId] = useState('')
  const [outcome,setOutcome] = useState('')
  const [checking,setChecking] = useState(false)

  async function check(): Promise<void> {
    setChecking(true)
    try {
      const response = await fetch('/api/text?id=' + id)
      if (!response.ok) throw Error()
      setOutcome((await response.json()).outcome)
    } catch {
      setOutcome('unknown')
    } finally {
      setChecking(false)
    }
  }

  async function read(): Promise<void> {
    setId('')
    setOutcome('')
    setText('')
    setStatus('Reading')
    const controller = new AbortController()
    setActive(controller)
    const signal = controller.signal
    try {
      // region: read
      const response = await fetch('/api/text?mode=' + mode, {
        method: 'POST', signal
      })
      if (!response.ok || !response.body) {
        throw Error('No readable answer')
      }
      setId(response.headers.get('X-Draft-Id') ?? '')
      let decoded = response.body.pipeThrough(
        new TextDecoderStream()
      )
      if (mode === 'read-error') {
        decoded = decoded.pipeThrough(simulateFailure())
      }
      const reader = decoded.getReader()
      let draft = ''
      while (true) {
        const {done, value} = await reader.read()
        if (done) break
        draft += value
        setText(draft)
      }
      // endregion
      // region: status
      signal.throwIfAborted()
      setStatus(draft === expected
        ? 'Draft matched'
        : 'Read ended · incomplete')
    } catch {
      setStatus(signal.aborted
        ? 'Stopped · incomplete'
        : 'Read failed · incomplete')
    } finally {
      setActive(undefined)
    }
    // endregion
  }
  return <>
    <label>Response <select disabled={!!active || checking} value={mode}
      onChange={event => setMode(event.target.value)}>
      <option value="normal">Normal</option>
      <option value="short">Short</option>
      <option value="fault">Service error</option>
      <option value="read-error">Read error</option>
    </select></label>{' '}
    <button disabled={!!active || checking} onClick={read}>Read</button>{' '}
    <button disabled={!active} onClick={() => active?.abort()}>Stop</button>
    <p role="status">{status}</p>
    <article>{text}</article>
    <p><button disabled={!id || !!active || checking}
      onClick={check}>Check service</button>{' '}
      <span aria-live="polite">{outcome}</span></p>
  </>
}
