// Current USGS OGC API; public CORS access, no credentials. Cache per region for 15 minutes.
export async function fetchGauges(region,fetcher=fetch) {
 const key='glaf-gauges-'+region;
 try{const hit=JSON.parse(sessionStorage.getItem(key));if(hit&&Date.now()-hit.saved<900000)return hit.data;}catch{}
 const b=window.__GAUGE_BOUNDS__?.[region];
 if(!b || ['ireland','netherlands','singapore','uae'].includes(region))return {region,sites:[],note:'USGS covers US regions'};
 const [s,w,n,e]=b;const since=new Date(Date.now()-48*3600000).toISOString();
 const query=new URLSearchParams({f:'json',bbox:[w,s,e,n].join(','),parameter_code:'00060',datetime:since+'/..',limit:'1000'});
 try{
 const r=await fetcher('https://api.waterdata.usgs.gov/ogcapi/v1/collections/latest-continuous/items?'+query,{signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('USGS unavailable');const d=await r.json();const byId=new Map();
 for(const f of d.features||[]){const p=f.properties||{},coords=f.geometry?.coordinates,value=Number(p.value),time=Date.parse(p.time);if(p.value==null||!Number.isFinite(value)||!coords||!Number.isFinite(time)||time<Date.now()-48*3600000||p.parameter_code!=='00060')continue;
 const code=p.monitoring_location_id;const old=byId.get(code);if(!old||time>Date.parse(old.time))byId.set(code,{code,name:code,lon:coords[0],lat:coords[1],streamflow_cfs:value,gage_height_ft:null,time:p.time});}
 const sites=[...byId.values()].slice(0,80);const result={region,sites,fetchedAt:new Date().toISOString(),latestObservation:sites.map(s=>s.time).sort().at(-1),source:'USGS',provisional:true};
 try{sessionStorage.setItem(key,JSON.stringify({saved:Date.now(),data:result}));}catch{}return result;
 }catch{return {region,sites:[],error:'USGS readings temporarily unavailable'};}
}
