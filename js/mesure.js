// LUXORA — Pixels publicitaires (Meta/Facebook et TikTok)
// Collez vos deux identifiants ci-dessous. Tant qu'un champ est vide, ce pixel reste inactif.
const LUXORA_META_PIXEL_ID   = "29666806969598359";   // Ex : "123456789012345"  (Gestionnaire d'événements Meta)
const LUXORA_TIKTOK_PIXEL_ID = "";   // Ex : "CABCDEF1234567890" (TikTok Ads > Événements)

(function(){
  // --- Meta Pixel ---
  if(LUXORA_META_PIXEL_ID){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', LUXORA_META_PIXEL_ID);
    fbq('track', 'PageView');
  }
  // --- TikTok Pixel ---
  if(LUXORA_TIKTOK_PIXEL_ID){
    !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
      ttq.load(LUXORA_TIKTOK_PIXEL_ID);
      ttq.page();
    }(window,document,'ttq');
  }

  // Événements communs. Aucune donnée personnelle (nom, téléphone) n'est envoyée aux pixels.
  // type : 'view' (fiche produit), 'cart' (ajout panier), 'checkout' (début commande), 'order' (commande envoyée)
  window.luxoraTrack = function(type, d){
    d = d || {};
    const value = d.value || 0, cur = "XAF";
    const ids = d.ids || [], name = d.name || "";
    try{
      if(window.fbq && LUXORA_META_PIXEL_ID){
        const base = { content_ids: ids, content_type: "product", value: value, currency: cur };
        if(type === "view")     fbq('track','ViewContent', Object.assign({content_name:name}, base));
        if(type === "cart")     fbq('track','AddToCart', Object.assign({content_name:name}, base));
        if(type === "checkout") fbq('track','InitiateCheckout', base);
        if(type === "order")    fbq('track','Purchase', base);
      }
      if(window.ttq && LUXORA_TIKTOK_PIXEL_ID){
        const base = { contents: ids.map(id => ({content_id:id, content_type:"product"})), value: value, currency: cur };
        if(type === "view")     ttq.track('ViewContent', Object.assign({content_name:name}, base));
        if(type === "cart")     ttq.track('AddToCart', Object.assign({content_name:name}, base));
        if(type === "checkout") ttq.track('InitiateCheckout', base);
        if(type === "order")    ttq.track('PlaceAnOrder', base);
      }
    }catch(e){}
  };
})();
