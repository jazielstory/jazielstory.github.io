/* JAZIEL — Adsterra display ads with independent Popunder and Smartlink controls. */
(() => {
"use strict";
const AD={popunder:"https://afders.org/1/e8e3e18e23bc98912be677b7e4e98def",smartlink:"https://arwf.org/4/567be2a4b422daea7690ad194e4426c1",nativeScript:"https://bicea.org/21/21eedcd70ecc4dcf8cf6340f7d9e4684",nativeContainer:"21eedcd70ecc4dcf8cf6340f7d9e4684",socialBar:"https://bicea.org/14/f5d1793f5b73998a1add1f2a84757d66",banner250:{key:"b33fe56ca46123d41e41df1a2a7f7dd3",src:"https://bicea.org/22/b33fe56ca46123d41e41df1a2a7f7dd3",width:300,height:250},banner50:{key:"634a517392bd7eee1be1ed4fe1b6f111",src:"https://bicea.org/22/634a517392bd7eee1be1ed4fe1b6f111",width:320,height:50}};
function addScript(src,parent,highPriority=false){const s=document.createElement("script");s.src=src;s.async=true;s.setAttribute("data-cfasync","false");if(highPriority)s.fetchPriority="high";(parent||document.head||document.documentElement).appendChild(s);return s}
function allowedPopunderUrl(value){try{const u=new URL(String(value||""));return u.protocol==="https:"&&u.hostname==="afders.org"&&/^\/1\/[a-f0-9]{32}$/i.test(u.pathname)}catch{return false}}
function loadPopunders(config){const a=config?.popunder?.adsterra;if(a?.enabled===true&&!window.__jazielAdsterraPopunderLoaded&&allowedPopunderUrl(a.scriptUrl)){window.__jazielAdsterraPopunderLoaded=true;addScript(a.scriptUrl)}}
function loadSmartlink(config){if(config?.smartlink?.enabled!==true||config.smartlink.url!==AD.smartlink||window.__jazielSmartlinkHandlerLoaded)return;window.__jazielSmartlinkHandlerLoaded=true;document.addEventListener("click",event=>{const link=event.target.closest("a.article-continue");if(link)window.open(AD.smartlink,"_blank","noopener,noreferrer")})}
function loadSocialBar(){if(window.__jazielAdsterraSocialBarLoaded)return;window.__jazielAdsterraSocialBarLoaded=true;addScript(AD.socialBar)}
function bannerFrame(slot,unit){const f=document.createElement("iframe");f.title="Advertisement";f.loading="lazy";f.width=String(unit.width);f.height=String(unit.height);f.style.cssText="display:block;border:0;max-width:100%;margin:0 auto;overflow:hidden";f.setAttribute("scrolling","no");f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;overflow:hidden"><script>var atOptions={key:"'+unit.key+'",format:"iframe",height:'+unit.height+',width:'+unit.width+',params:{}};</script><script data-cfasync="false" src="'+unit.src+'" onerror="parent.postMessage({type:\'jaziel-ad-load-failed\'},\'*\')"></script></body></html>';slot.replaceChildren(f);return f}
function removeFailedSlot(slot){if(slot&&slot.isConnected)slot.remove()}
function loadDisplayAds(){
 const slots=[...document.querySelectorAll(".ad-slot")];if(!slots.length)return;
 const first=slots.shift();
 if(!document.getElementById(AD.nativeContainer)){
  first.replaceChildren();
  const holder=document.createElement("div");holder.id=AD.nativeContainer;first.appendChild(holder);
  const script=addScript(AD.nativeScript,first,true);
  script.addEventListener("error",()=>removeFailedSlot(first),{once:true});
  window.setTimeout(()=>{
   const rendered=holder.querySelector("iframe,ins,img,a,video")||holder.childElementCount>0;
   if(!rendered)removeFailedSlot(first);
  },5000);
 }
 const unit=window.matchMedia&&window.matchMedia("(max-width: 600px)").matches?AD.banner50:AD.banner250;
 slots.forEach(slot=>{
  const frame=bannerFrame(slot,unit);
  frame.addEventListener("error",()=>removeFailedSlot(slot),{once:true});
 });
}
window.addEventListener("message",event=>{if(event.data?.type!=="jaziel-ad-load-failed")return;document.querySelectorAll(".ad-slot iframe").forEach(frame=>{if(frame.contentWindow===event.source)removeFailedSlot(frame.parentElement)})});
async function initialize(){loadSocialBar();loadDisplayAds();try{const response=await fetch("/assets/data/ads-config.json",{cache:"no-store"});if(!response.ok)throw new Error("Ad configuration unavailable");const config=await response.json();loadPopunders(config);loadSmartlink(config)}catch(error){console.warn("Jaziel advertising configuration:",error)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initialize,{once:true});else initialize();
})();