// Script a single text completion.
// Book: Chapter 2, section 2.2
// Run: node model.ts
import { MockLanguageModelV4 } from 'ai/test'

export function fixed(text: string): MockLanguageModelV4 {
  return new MockLanguageModelV4({
    doGenerate: {
      content: [{ type: 'text', text }],
      finishReason: { unified: 'stop', raw: 'stop' },
      usage: {
        inputTokens: {
          total: undefined, noCache: undefined,
          cacheRead: undefined, cacheWrite: undefined
        },
        outputTokens: {
          total: undefined, text: undefined, reasoning: undefined
        }
      },
      warnings: []
    }
  })
}
