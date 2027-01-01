// Limit requests to the local lab.
// Book: Chapter 2, section 2.4
// Run: node model.ts a http://localhost:3000
import { generateText } from 'ai'
import { existsSync } from "node:fs"
import { loadEnvFile } from "node:process"
import { createOpenAICompatible } from '@ai-sdk/openai-compatible'

export async function send(desk: 'a' | 'b', origin: string, question: string): Promise<void> {
  // region: guard
  if (existsSync(".env")) loadEnvFile(".env")
  const name = process.env.DESK_MODEL?.trim()
  if (!name) {
    console.log('Missing DESK_MODEL')
    process.exitCode = 1
    return
  }
  // endregion
  if (!/^http:\/\/(localhost|127\.0\.0\.1):[0-9]+$/.test(origin)) {
    throw Error('Use the local HTTP address including the port')
  }
  // region: local
  const baseURL = origin + '/api/mock/' + desk
  const provider = createOpenAICompatible({
    name: 'desk-' + desk,
    baseURL,
    fetch: (url, init) =>
      fetch(url, { ...init, redirect: 'error' })
  })
  const result = await generateText({
    model: provider.chatModel(name),
    prompt: question,
    maxRetries: 0
  })
  console.log('reply:', result.text)
  // endregion
}
