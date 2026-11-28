import Script from "next/script";

/**
 * Browser-only pageview capture using PostHog's supported HTML snippet.
 *
 * This intentionally uses the existing POSTHOG_KEY (a PUBLIC project
 * ingestion token) rather than a separate client-side secret or npm package.
 * The HMAC identity secret is never passed to the browser.
 *
 * Privacy: only pageviews; no autocapture, form capture or recordings.
 * URL query strings (including diagnostic return tokens) and referrers are
 * removed before an event leaves the browser. Diagnostic funnel events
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
    Object.keys(props).forEach(function(k){
      if(/url|referrer|search|query|utm_|gclid|fbclid|pathname|title|element|text/i.test(k))delete props[k];
    });
    props.$current_url=window.location.origin+window.location.pathname;
    props.$pathname=window.location.pathname;
    return event;
  }
});`;

  return <Script id="posthog-browser-pageviews" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: code }} />;
}
