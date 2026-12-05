// Submit the live URL to IndexNow (Bing, Yandex, Seznam, Naver) for fast indexing.
// DuckDuckGo & Yahoo results are powered by Bing, so this speeds those up too.
// Run AFTER deploying on the real domain:  node scripts/indexnow.mjs
const KEY = 'fe7a3610db496e4a59556d61cf340e9f';
const HOST = 'indrajeetkrshourya.online';
const body = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: [`https://${HOST}/`],
};
const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log('IndexNow response:', res.status, res.statusText);
