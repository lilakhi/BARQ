const http=require('node:http'),fs=require('node:fs'),{randomUUID}=require('node:crypto')
const html=fs.readFileSync(__dirname+'/BARQ.html','utf8')
const {game,names}=Function(html.split('<script>')[1].split('// client')[0]+';return engine()')()
const matchSettings={limit:50,duration:0} // seconds, 0 = unlimited
const rooms=[],clients=new Map()
let last=Date.now()
setInterval(()=>{
let now=Date.now(),dt=Math.min(.08,(now-last)/1000);last=now
for(let [key,c] of clients)if(now-c.time>8000){
let r=c.room;r.s.players=r.s.players.filter(p=>p.id!==c.id);delete r.inputs[c.id];clients.delete(key)
if(!r.s.players.length)rooms.splice(rooms.indexOf(r),1)}
for(let r of rooms)if(r.s.players.length>=2||r.s.winner!==null)r.tick(dt,r.inputs)
},1000/60)
http.createServer((req,res)=>{
if(req.url==='/'&&req.method==='GET'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html)}
if(req.url!=='/play'||req.method!=='POST'||req.headers['content-type']!=='application/json'){res.writeHead(404);return res.end()}
let raw='';req.on('data',b=>{raw+=b;if(raw.length>1024)req.destroy()})
req.on('end',()=>{
try{
let h=JSON.parse(raw),token=h.token,c=clients.get(token)
if(![h.a,h.pitch,h.r,h.f].every(x=>Number.isFinite(x)&&Math.abs(x)<1e6))throw Error()
if(!c){
if(token||clients.size>=240)throw Error()
let room=rooms.find(r=>r.s.winner===null&&r.s.players.length<8)
if(!room){room=game(rooms.length%names.length,matchSettings);room.inputs={};rooms.push(room)}
token=randomUUID();c={room,id:room.add().id};clients.set(token,c)}
c.time=Date.now();let {room,id}=c,old=room.inputs[id]
room.inputs[id]={a:h.a,pitch:Math.max(-.32,Math.min(.32,h.pitch)),r:h.r,f:h.f,jump:!!h.jump||!!old?.jump,shot:!!h.shot||!!old?.shot,reset:old?.reset}
res.setHeader('Content-Type','application/json');res.end(JSON.stringify({token,id,s:room.s.players.length>=2?room.s:null}))
}catch{res.writeHead(400);res.end()}})
}).listen(process.env.PORT||8080,()=>console.log('BARQ running at http://localhost:'+(process.env.PORT||8080)))
