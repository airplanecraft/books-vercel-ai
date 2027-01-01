// Supply scripted responses without a provider account.
// Book: Chapter 3, section 3.1
// Run: node example.ts
import { MockLanguageModelV4 } from 'ai/test'

export function scripted(
  parts: string[], pause = 0, failAfter = -1
): MockLanguageModelV4 {
  const usage = {
    inputTokens: {
      total: undefined, noCache: undefined,
      cacheRead: undefined, cacheWrite: undefined
    },
    outputTokens: {
      total: undefined, text: undefined, reasoning: undefined
    }
  }
  const finishReason = { unified: 'stop' as const, raw: 'stop' }
  const wait = () => new Promise(resolve => setTimeout(resolve, pause))
  return new MockLanguageModelV4({
    doGenerate: async () => {
      for (const part of parts) await wait()
      return {
        content: [{type:'text', text:parts.join('')}],
        finishReason, usage, warnings:[]
      }
    },
    doStream: async ({abortSignal}) => ({
      stream: new ReadableStream({
        async start(controller) {
          controller.enqueue({type:'stream-start', warnings:[]})
          const id = 'draft'
          controller.enqueue({type:'text-start', id})
          for (const [index, delta] of parts.entries()) {
            await wait()
            if (abortSignal?.aborted) return controller.close()
            if (index === failAfter) {
              controller.enqueue({type:'error', error:new Error('Desk interrupted')})
              return controller.close()
            }
            controller.enqueue({type:'text-delta', id, delta})
          }
          controller.enqueue({type:'text-end', id})
          controller.enqueue({type:'finish', finishReason, usage})
          controller.close()
        }
      })
    })
  })
}
