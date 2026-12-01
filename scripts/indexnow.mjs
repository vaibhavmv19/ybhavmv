// Pings IndexNow (Bing, Yandex, Seznam and partners) with every URL in the sitemap.
// The key file is served from public/<key>.txt. Run after a production deploy:
//   npm run indexnow
const HOST = "ybhavmv.in";
const KEY = "4be0176ef5810c2ee6dd9b18906b2c19";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemapResponse = await fetch(`https://${HOST}/sitemap.xml`);
if (!sitemapResponse.ok) {
  console.error(`Could not read sitemap: ${sitemapResponse.status}`);
  process.exit(1);
}

const sitemap = await sitemapResponse.text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) {
  console.error("No URLs found in the sitemap.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});

console.log(`IndexNow: ${response.status} ${response.statusText} — submitted ${urlList.length} URLs`);
