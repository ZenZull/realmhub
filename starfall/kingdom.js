// Public addresses only. Leave blank during LAN testing. Funding totals are verified manually.
(()=>{
 const host='https://starfall.107-170-53-6.sslip.io', region='', supportURL=document.getElementById('donate').href, raised=null, goal=50, asOf=''
 const byId=id=>document.getElementById(id)
 const secure=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
 const share=byId('shareKingdom')
 share.onclick=async()=>{
  const url=location.href.split(/[?#]/)[0]
  try{
   if(navigator.share)return await navigator.share({title:'Starfall · Xezu Studios',url})
   await navigator.clipboard.writeText(url);byId('shared').textContent='Link copied!'
  }catch(e){if(e.name!=='AbortError')byId('shared').textContent=url}
 }
 if(secure(supportURL)){
  const link=byId('donate')
  link.href=supportURL;link.hidden=false
  byId('fundLabel').textContent='Help expand the realm'
  byId('fundNote').textContent='Pick any amount on Ko-fi. These supporter names are just for fun.'
  const tiers=byId('tiers')
  tiers.hidden=false
  for(const item of ['$1 · Little Spark','$5 · Shooting Star','$10 · Guiding Star','$25 · Celestial Guardian','$50+ · Keeper of the Stars']){
   const row=document.createElement('span');row.textContent=item;tiers.append(row)
  }
  if(Number.isFinite(raised)&&raised>=0&&goal>0&&asOf){
   const bar=byId('fundBar');bar.max=goal;bar.value=raised;bar.hidden=false;bar.setAttribute('aria-label','Server expansion funding')
   byId('fundLabel').textContent='$'+raised+' raised toward $'+goal
   byId('fundNote').textContent+=' Updated '+asOf+'.'
  }
 }
 if(!secure(host))return
 byId('region').textContent=region||'Starfall Kingdom'
 byId('accessText').textContent='Starfall is in Open Beta. Anyone can play: open the game, choose Register at the Guild and pick a name and password. PC and Android share one realm. Use Account → Link devices to bring your progress along.'
 const link=byId('launch'),status=byId('availability')
 link.href=host
 async function update(){
  if(document.hidden)return
  try{
   const r=await fetch(new URL('/status',host),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(6000)})
   const s=await r.json()
   if(!r.ok||s.realm!=='Starfall Kingdom'||!['Online','Paused','Queueing'].includes(s.state))throw Error()
   status.textContent=status.dataset.state=s.maintenance?'Paused':s.state
   byId('population').textContent=s.players+' / '+s.capacity
   byId('waiting').textContent=s.waiting+' waiting'
   byId('version').textContent='Open Beta '+s.version
   byId('realmNote').textContent=(s.maintenance?'Maintenance · New arrivals are paused. ':'')+'Last checked at '+new Date().toLocaleTimeString()
   link.hidden=s.maintenance
   link.textContent=s.state==='Queueing'?'Join the queue':'Play Starfall'
  }catch{
   status.textContent=status.dataset.state='Status unavailable'
   byId('population').textContent=byId('waiting').textContent='—'
   byId('realmNote').textContent='We couldn’t reach the realm. Checking again shortly.'
   link.hidden=true
  }
 }
 update();setInterval(update,30000);document.addEventListener('visibilitychange',update)
})()
