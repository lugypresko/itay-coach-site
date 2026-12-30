import Script from "next/script";

/**
 * Browser-only pageview capture using PostHog's supported HTML snippet.
 *
 * This intentionally uses the existing POSTHOG_KEY (a PUBLIC project
 * ingestion token) rather than a separate client-side secret or npm package.
 * The HMAC identity secret is never passed to the browser.
 *
 * Privacy: only pageviews; no autocapture, form capture or recordings.
 * URL query strings (including diagnostic return tokens) and raw referrers are
 * removed before an event leaves the browser. Only four validated campaign
 * tokens and the internal flag are restored. Diagnostic funnel events
 * continue to be emitted independently by the server.
 */
export function PostHogBrowser() {
  const token = process.env.POSTHOG_KEY?.trim();
  const host = process.env.POSTHOG_HOST?.trim() || "https://eu.i.posthog.com";
  if (!token || !/^https:\/\/eu\.i\.posthog\.com\/?$/.test(host)) return null;

  const code = `
!function(t,e){var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group identify setPersonProperties setPersonPropertiesForFlags resetPersonPropertiesForFlags resetGroups onFeatureFlags addFeatureFlagsHandler onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init(${JSON.stringify(token)},{
  api_host:${JSON.stringify(host.replace(/\/$/, ""))},
  defaults:"2026-08-30",
  capture_pageview:true,
  capture_pageleave:false,
  autocapture:false,
  rageclick:false,
  disable_session_recording:true,
  persistence:"memory",
  person_profiles:"identified_only",
  opt_in_site_apps:false,
  before_send:function(event){
    if(!event||event.event!=="$pageview")return null;
    var props=event.properties||{};
    // Strip the SDK's unsanitized acquisition properties before restoring only
    // the same four campaign tokens allowed by the diagnostic attribution contract.
    Object.keys(props).forEach(function(k){
      if(/url|referrer|search|query|utm_|gclid|fbclid|pathname|title|element|text/i.test(k)||k==="$set"||k==="$set_once"||k==="internal")delete props[k];
    });
    props.$current_url=window.location.origin+window.location.pathname;
    props.$pathname=window.location.pathname;
    var params=new URLSearchParams(window.location.search);
    ["utm_source","utm_medium","utm_campaign","utm_content"].forEach(function(k){
      var value=params.get(k);
      if(value!==null){
        value=value.trim();
        if(/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(value))props[k]=value;
      }
    });
    // Do not turn a previous first-touch from sessionStorage into a new web
    // acquisition. Diagnostic API attribution remains a separate contract.
    var internal=params.get("internal")==="1";
    try{internal=internal||window.localStorage.getItem("push_internal")==="1";}catch{}
    try{internal=internal||document.cookie.split(";").some(function(part){return part.trim()==="push_internal=1";});}catch{}
    if(internal)props.internal=true;
    event.properties=props;
    return event;
  }
});`;

  return <Script id="posthog-browser-pageviews" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: code }} />;
}
