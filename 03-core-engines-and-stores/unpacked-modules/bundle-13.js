function htmlDecode(input) {
  var doc = new DOMParser().parseFromString(input, "text/html");
  return doc.documentElement.textContent;
}
var initialDataEl = document.getElementById('wf-initial-data');
var initialData = {};
try {
  initialData = JSON.parse(htmlDecode(initialDataEl.innerHTML));
} catch (e) {
  console.log("Failed to parse initial data");
}
window.webflowInitialData = initialData;
window.datadogRumConfig = {
  "applicationId": "f3c57749-9e82-4d88-becf-68d52740251a",
  "clientToken": "pub169e3de286f8f5a3a10c221c89a167d3",
  "sampleRate": 100,
  "replaySampleRate": 0,
  "env": "prod",
  "version": "dev-0289dc5e839db290561e995389caf58f3a323059",
  "allowedTracingOrigins": ["https://*.design.webflow.com", "https://webflow.com", "http://webflow.com", "https://www.webflow.com"]
};
window.knockPublicApiKey = "pk_7BLSLgk-dHqgZTVJJlHyJyugCUQchzBzy0Ao0mdYwWo";
window._pendoPublicApiKey = null;
window.exploConfig = {};