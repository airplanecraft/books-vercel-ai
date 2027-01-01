// Give each business result its own visible interpretation.
// Book: Chapter 18, section 18.2
// Run: node dev.mjs
type Result = Record<string, unknown>
export default function ResultCard({value}:{value:Result}){
  let title='Saved order card',description='Order '+value.orderId+' · format v'+value.version
  if(value.error){title='Unable to complete request';description=String(value.error)}
  else if(value.ref){title='Policy instruction';description=String(value.text)}
  else if(value.receipt){title='Refund registration';description='Receipt '+value.receipt+
    (value.decision?' · decision '+value.decision:'')+'. Payment evidence is checked separately.'}
  else if(value.state==='investigate'){title='Staff investigation';description='The assigned seat can investigate the conflicting L2 evidence.'}
  else if(value.state){title='Payment evidence';description=value.state==='disputed'?
    'Disputed · total undetermined. L2 records disagree.':
    String(value.state)+' · '+value.paid+' cents settled.'}
  return <article><h2>{title}</h2><p>{description}</p>
    <details><summary>Technical record</summary><pre>{JSON.stringify(value,null,2)}</pre></details>
  </article>
}
