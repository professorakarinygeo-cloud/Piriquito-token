// Cloudflare Worker — somente diagnóstico, sem exposição de chaves e sem transações.
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","access-control-allow-origin":"*","cache-control":"no-store","x-content-type-options":"nosniff"}});
export default {async fetch(request,env){const url=new URL(request.url);
if(request.method==="OPTIONS") return new Response(null,{status:204,headers:{"access-control-allow-origin":"*","access-control-allow-methods":"GET, OPTIONS","access-control-allow-headers":"content-type"}});
if(request.method!=="GET")return json({error:"Metodo nao permitido"},405);
if(url.pathname==="/health")return json({project:"Piriquito Token Creator",status:"online",network:"Stellar public (planejada)",channels_key_configured:Boolean(env.STELLAR_API_KEY),token_issuance_enabled:false,real_transfers_enabled:false,note:"Chave de Channels sozinha nao cria tokens na Mainnet."});
return json({project:"Piriquito Token Creator",endpoints:["GET /health"],documentation:"https://github.com/professorakarinygeo-cloud/Piriquito-token",status:"base segura; emissao real desabilitada"});}};