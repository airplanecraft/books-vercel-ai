// Local-only login fixtures. Browser-supplied owner fields have no authority.
const sessions=new Map([['desk=alpha',{owner:'first',seat:'seat-a'}],['desk=gamma',{owner:'first',seat:'seat-b'}],['desk=beta',{owner:'second',seat:'seat-b'}]])
export function session(request){
  const fields = (request.headers.get('cookie') ?? '').split(';')
  const desk = fields.map(field => field.trim())
    .filter(field => field.split('=', 1)[0].trim() === 'desk')
  return desk.length === 1 ? sessions.get(desk[0]) ?? null : null
}
