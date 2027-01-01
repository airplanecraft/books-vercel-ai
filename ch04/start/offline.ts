// Local reply in two pieces.
// Book: Chapter 4, section 4.1
// Run: node dev.mjs
import {simulateReadableStream} from 'ai'
import {MockLanguageModelV4} from 'ai/test'

export function fixed(): MockLanguageModelV4 {
  return new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunkDelayInMs: 240,
        chunks: [
          {type:'text-start', id:'reply'},
          {type:'text-delta', id:'reply', delta:'Keep '},
          {type:'text-delta', id:'reply', delta:'the receipt.'},
          {type:'text-end', id:'reply'},
          {type:'finish',finishReason:{unified:'stop',raw:'stop'},
            usage:{
              inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},
              outputTokens:{total:undefined,text:undefined,reasoning:undefined}
            }}
        ]
      })
    })
  })
}
