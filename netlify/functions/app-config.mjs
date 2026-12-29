/* Public browser configuration only. Never return a Supabase secret/service_role key. */
export default async function handler(req){
  if(req.method!=='GET')return new Response(JSON.stringify({error:'method_not_allowed'}),{status:405,headers:{'content-type':'application/json'}});
  const url=process.env.SUPABASE_URL||'';
  const publishableKey=process.env.SUPABASE_PUBLISHABLE_KEY||'';
  const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)&&Boolean(publishableKey)&&!publishableKey.startsWith('sb_secret_');
  return new Response(JSON.stringify(configured?{configured:true,url,publishableKey}:{configured:false}),{
    status:200,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}
  });
}
