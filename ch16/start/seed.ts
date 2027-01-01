// Seed only a previously unused database path.
// Book: Chapter 16, section 16.1
// Run: node seed.ts
import {createStore} from './store.ts'
createStore('out/desk.sqlite')
console.log('Seeded out/desk.sqlite')
