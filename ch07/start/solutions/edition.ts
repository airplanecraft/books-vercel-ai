// Prove that overlapping dates alone cannot identify an edition.
// Book: Chapter 7, section 7.4
// Run: node solutions/edition.ts
import { catalog,retrieve } from '../retrieve.ts'
const rows = [...catalog,{...catalog[2],id:'T-99',edition:'C',text:'Keep the revised ticket.'}]
console.log(retrieve('O-101','2027-10-03','first',rows).hits.map(c=>c.id).join(', '))
console.log(rows.filter(row=>row.from <= '2027-10-03' && '2027-10-03' < row.until).map(row=>row.id).join(', '))
