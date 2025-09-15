const sitesBloqueados = [
    "*://*.facebook.com/*",
    "*://*.instagram.com/*",
    "*://*.tiktok.com/*"
  ];
  
  chrome.webRequest.onBeforeRequest.addListener(
    (detalhes) => {
      return { redirectUrl: chrome.runtime.getURL("redirect.html") };
    },
    { urls: sitesBloqueados },
    ["blocking"]
  );
  