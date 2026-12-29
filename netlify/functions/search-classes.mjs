/* Server-side YouTube search for EM-Move. API key is never sent to the browser. */
const json=(data,status=200,cache=false)=>new Response(JSON.stringify(data),{
  status,headers:{
    'Content-Type':'application/json; charset=utf-8',
    'Cache-Control':cache?'public, max-age=0, s-maxage=900':'no-store',
    ...(cache?{'Netlify-CDN-Cache-Control':'public, s-maxage=900, stale-while-revalidate=3600'}:{}),
    'X-Content-Type-Options':'nosniff'
  }
});
function durationSeconds(iso){
  const m=/^P(?:([0-9]+)D)?T?(?:([0-9]+)H)?(?:([0-9]+)M)?(?:([0-9]+)S)?$/.exec(String(iso||''));
  if(!m)return 0;
  return Number(m[1]||0)*86400+Number(m[2]||0)*3600+Number(m[3]||0)*60+Number(m[4]||0);
}
function category(title){
  const t=title.toLowerCase();
  if(/pilates|barre/.test(t))return 'pilates';
  if(/posture|upper back|back workout|back &|back and|rear delt|band pull.apart/.test(t))return 'posture';
  if(/yoga|stretch|mobility|recovery|flexibility/.test(t))return 'recovery';
  if(/cardio|hiit|dance|walk at home|walking workout/.test(t))return 'cardio';
  return 'strength';
}
function equipment(title){
  const t=title.toLowerCase();
  if(/dumbbells?|hand weights|light weights/.test(t))return 'dumbbells';
  if(/resistance bands?|mini band|booty band/.test(t))return 'bands';
  return 'none';
}
function patterns(type,title){
  const t=title.toLowerCase();
  if(type==='recovery')return ['mobility'];
  if(type==='cardio')return ['cardio'];
  if(type==='pilates')return ['core','mobility'];
  if(type==='posture')return ['pull'];
  if(/glutes?|lower body|legs?|booty/.test(t))return ['squat','hinge','unilateral'];
  if(/upper body|arms?|shoulder/.test(t))return ['push','pull'];
  if(/abs?|core/.test(t))return ['core'];
  return ['squat','hinge','push','pull','core'];
}
function homeCompatible(title){
  const t=title.toLowerCase();
  // A mat, dumbbells (5–20 lb), bands, and bodyweight only.
  return !/barbell|treadmill|stairmaster|reformer|gym machine|cable machine|rowing machine|indoor cycling|spin bike|stationary bike|pull.up bar|kettlebell|bench press/.test(t);
}
function relevantVideo(title){return /pilates|yoga|workout|exercise|stretch|mobility|cardio|hiit|sculpt|strength|toning|fitness|abs|glutes|bodyweight|back|posture/i.test(title);}
async function getJson(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(9000)});
  const data=await response.json();
  if(!response.ok){
    const reason=String(data?.error?.errors?.[0]?.reason||'');
    if(/quota|rateLimit/i.test(reason))throw Object.assign(Error('quota_exceeded'),{code:'quota_exceeded'});
    throw Object.assign(Error('youtube_error'),{code:'youtube_error'});
  }
  return data;
}
function queryText(q){
  // Help YouTube avoid gym-heavy results, without overriding the user's query.
  return /\b(home|at.home|no equipment|bodyweight|mat)\b/i.test(q)?q:q+' at home workout';
}
export default async function handler(req){
  if(req.method!=='GET')return json({error:'method_not_allowed'},405);
  const apiKey=process.env.YOUTUBE_API_KEY;
  if(!apiKey)return json({error:'not_configured'},503);
  const url=new URL(req.url);
  const q=String(url.searchParams.get('q')||'').trim().replace(/[\x00-\x1f]/g,' ').slice(0,160);
  const mode=url.searchParams.get('mode');
  const channelId=String(url.searchParams.get('channelId')||'');
  if(channelId&&!/^UC[\w-]{22}$/.test(channelId))return json({error:'invalid_channel'},400);
  if(!channelId&&q.length<2)return json({error:'enter_a_search'},400);
  try{
    if(mode==='channels'){
      if(q.length<2)return json({error:'enter_an_instructor'},400);
      const channelURL=new URL('https://www.googleapis.com/youtube/v3/search');
      Object.entries({part:'snippet',type:'channel',q,maxResults:'8',safeSearch:'moderate',key:apiKey}).forEach(([k,v])=>channelURL.searchParams.set(k,v));
      const channelResults=await getJson(channelURL);
      const channels=(channelResults.items||[]).map(x=>({id:x.id?.channelId,name:String(x.snippet?.channelTitle||x.snippet?.title||'').slice(0,65)}))
        .filter(c=>/^UC[\w-]{22}$/.test(c.id||'')&&c.name);
      return json({channels},200,true);
    }
    const target=Number((q.match(/\b(\d{1,3})\s*(?:min|minute|minutes|mins)\b/i)||[])[1])||0;
    const search=new URL('https://www.googleapis.com/youtube/v3/search');
    const params={part:'snippet',type:'video',maxResults:'35',safeSearch:'moderate',videoEmbeddable:'true',videoSyndicated:'true',key:apiKey};
    if(channelId){params.channelId=channelId;params.order='viewCount';if(q.length>1)params.q=q;}
    else params.q=queryText(q);
    Object.entries(params).forEach(([k,v])=>search.searchParams.set(k,v));
    const results=await getJson(search);
    const ids=(results.items||[]).map(x=>x.id?.videoId).filter(x=>typeof x==='string'&&/^[\w-]{11}$/.test(x)).slice(0,35);
    if(!ids.length)return json({videos:[]},200,true);
    const videosURL=new URL('https://www.googleapis.com/youtube/v3/videos');
    Object.entries({part:'snippet,contentDetails,statistics,status',id:ids.join(','),key:apiKey}).forEach(([k,v])=>videosURL.searchParams.set(k,v));
    const videosResult=await getJson(videosURL);
    const order=new Map(ids.map((id,i)=>[id,i]));
    const videos=(videosResult.items||[]).filter(v=>v.status?.embeddable!==false&&v.status?.privacyStatus==='public')
      .map(v=>{
        const title=String(v.snippet?.title||'').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"');
        const seconds=durationSeconds(v.contentDetails?.duration);
        const minutes=Math.max(1,Math.round(seconds/60));
        const type=category(title);
        return {id:v.id,title:title.slice(0,190),creator:String(v.snippet?.channelTitle||'YouTube').slice(0,100),channelId:String(v.snippet?.channelId||''),minutes,type,gear:equipment(title),level:/advanced|intense|expert/i.test(title)?'regular':'all',patterns:patterns(type,title),desc:String(v.snippet?.description||'').slice(0,180),views:Number(v.statistics?.viewCount||0),_index:order.get(v.id)||0};
      }).filter(v=>v.minutes>=5&&v.minutes<=90&&relevantVideo(v.title)&&homeCompatible(v.title));
    videos.sort((a,b)=>{
      const grade=v=>{
        const closeness=target?Math.max(0,38-Math.abs(v.minutes-target)*5):0;
        const popularity=Math.min(26,Math.log10(v.views+1)*3.2);
        const words=q.toLowerCase().split(/\W+/).filter(x=>x.length>3&&!['minutes','minute','workout','home','with','without'].includes(x));
        const match=words.reduce((n,w)=>n+(v.title.toLowerCase().includes(w)?8:0),0);
        return closeness+popularity+match-Math.max(0,v._index)*.15;
      };
      return grade(b)-grade(a);
    });
    return json({videos:videos.slice(0,24).map(({_index,...v})=>v),channelId:channelId||undefined},200,true);
  }catch(err){
    if(err.code==='quota_exceeded')return json({error:'quota_exceeded'},429);
    return json({error:'youtube_unavailable'},502);
  }
}
