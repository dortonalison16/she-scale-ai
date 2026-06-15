import { execSync } from 'child_process';

const sources = [
  {"id":"elpha-blog","name":"Elpha Blog","type":"rss","url":"https://blog.elpha.com/feed","publisher_weight":0.8},
  {"id":"ifw-blog","name":"IFundWomen Blog","type":"rss","url":"https://ifundwomen.com/blog/feed","publisher_weight":0.7},
  {"id":"luminary-blog","name":"Luminary Blog","type":"rss","url":"https://www.luminary.com/blog/feed","publisher_weight":0.6},
  {"id":"forbes-women","name":"Forbes Women","type":"rss","url":"https://www.forbes.com/women/feed","publisher_weight":1.0},
  {"id":"inc-women","name":"Inc. Women Entrepreneurs","type":"rss","url":"https://www.inc.com/women/feed","publisher_weight":0.9},
  {"id":"entrepreneur-women","name":"Entrepreneur - Women","type":"rss","url":"https://www.entrepreneur.com/topic/women-entrepreneur/feed","publisher_weight":0.9},
  {"id":"dreamers-doers","name":"Dreamers & Doers Blog","type":"http","url":"https://dreamersanddoers.com/blog","publisher_weight":0.6},
  {"id":"chief-blog","name":"Chief Blog","type":"http","url":"https://chief.com/articles","publisher_weight":0.7},
  {"id":"reddit-ent","name":"Reddit r/Entrepreneur","type":"api","url": "https://www.reddit.com/r/Entrepreneur/hot.json", "api_endpoint":"https://www.reddit.com/r/Entrepreneur/hot.json","publisher_weight":0.5,"fetch_interval_minutes":360},
  {"id":"reddit-smbiz","name":"Reddit r/SmallBusiness","type":"api","url": "https://www.reddit.com/r/smallbusiness/hot.json", "api_endpoint":"https://www.reddit.com/r/smallbusiness/hot.json","publisher_weight":0.5,"fetch_interval_minutes":360},
  {"id":"newsapi","name":"NewsAPI Entrepreneurship","type":"api","url": "https://newsapi.org/v2/everything", "api_endpoint":"https://newsapi.org/v2/everything","api_key_env":"NEWSAPI_KEY","publisher_weight":0.8},
  {"id":"producthunt","name":"Product Hunt New Tools","type":"api","url": "https://api.producthunt.com/v2/api/graphql", "api_endpoint":"https://api.producthunt.com/v2/api/graphql","api_key_env":"PRODUCTHUNT_KEY","publisher_weight":0.7,"fetch_interval_minutes":720}
];

function dbQuery(sql) {
    try {
        const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`).toString();
        return JSON.parse(output);
    } catch (e) {
        console.error("DB Query Error:", e.message);
        return [];
    }
}

console.log("Seeding sources...");
for (const s of sources) {
    const sql = `INSERT OR REPLACE INTO sources (id, name, type, url, api_endpoint, api_key_env, publisher_weight, fetch_interval_minutes) 
                 VALUES ('${s.id}', '${s.name}', '${s.type}', '${s.url}', '${s.api_endpoint || ''}', '${s.api_key_env || ''}', ${s.publisher_weight}, ${s.fetch_interval_minutes || 1440})`;
    dbQuery(sql);
}
console.log("Done.");
