// Read the shipped synthetic source without changing it.
import {DatabaseSync} from 'node:sqlite'
// region: legacy
const db=new DatabaseSync('fixtures/v1.sqlite',{readOnly:true})
console.log(JSON.stringify(db.prepare('SELECT body FROM cards').get()))
db.close()
// endregion
