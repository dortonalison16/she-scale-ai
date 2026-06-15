import Parser from 'rss-parser';
import * as cheerio from 'cheerio';
import { execSync } from 'child_process';
import crypto from 'crypto';

const parser = new Parser();

function dbQuery(sql) {
    try {
        const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`).toString();
        return JSON.parse(output);
    } catch (e) {
        console.error("DB Query Error:", e.message, "SQL:", sql);
        return [];
    }
}

async function fetchRss(source) {
    console.log(`Fetching RSS: ${source.name} (${source.url})`);
    try {
        const feed = await parser.parseURL(source.url);
        return feed.items.map(item => ({
            external_url: item.link || '',
            title: item.title || '',
            raw_html: item.content || item.contentSnippet || '',
            raw_text: item.contentSnippet || item.content || '',
            author: item.creator || item.author || '',
            published_at: item.isoDate || item.pubDate || new Date().toISOString(),
            word_count: (item.contentSnippet || item.content || '').split(/\s+/).length
        }));
    } catch (err) {
        console.error(`Error fetching RSS ${source.name}:`, err.message);
        return [];
    }
}

async function fetchApi(source) {
    console.log(`Fetching API: ${source.name} (${source.api_endpoint})`);
    if (source.api_endpoint.includes('reddit.com')) {
        try {
            const resp = await fetch(source.api_endpoint, {
                headers: { 'User-Agent': 'SheScaleAI/1.0' }
            });
            const data = await resp.json();
            return data.data.children.map(p => ({
                external_url: `https://reddit.com${p.data.permalink}`,
                title: p.data.title,
                raw_html: p.data.selftext_html || '',
                raw_text: p.data.selftext || '',
                author: p.data.author,
                published_at: new Date(p.data.created_utc * 1000).toISOString(),
                word_count: (p.data.title + ' ' + p.data.selftext).split(/\s+/).length
            }));
        } catch (err) {
            console.error(`Error fetching Reddit ${source.name}:`, err.message);
            return [];
        }
    }
    // NewsAPI and ProductHunt would go here if we had keys
    return [];
}

async function fetchHttp(source) {
    console.log(`Fetching HTTP: ${source.name} (${source.url})`);
    try {
        const resp = await fetch(source.url, {
            headers: { 'User-Agent': 'SheScaleAI/1.0 TrendIntelligence' }
        });
        const html = await resp.text();
        const $ = cheerio.load(html);
        const results = [];
        
        $('article, .post, .entry').slice(0, 10).each((i, el) => {
            const title = $(el).find('h1, h2, h3').first().text().trim();
            const link = $(el).find('a').first().attr('href');
            const text = $(el).text().trim();
            
            if (title && link) {
                results.push({
                    external_url: link.startsWith('http') ? link : new URL(link, source.url).href,
                    title: title,
                    raw_html: $(el).html(),
                    raw_text: text,
                    author: '',
                    published_at: new Date().toISOString(),
                    word_count: text.split(/\s+/).length
                });
            }
        });
        return results;
    } catch (err) {
        console.error(`Error fetching HTTP ${source.name}:`, err.message);
        return [];
    }
}

async function collect() {
    console.log("Starting Trend Collector...");
    
    const sources = dbQuery("SELECT * FROM sources WHERE active = 1");
    console.log(`Found ${sources.length} active sources.`);

    for (const source of sources) {
        let items = [];
        if (source.type === 'rss') {
            items = await fetchRss(source);
        } else if (source.type === 'api') {
            items = await fetchApi(source);
        } else if (source.type === 'http') {
            items = await fetchHttp(source);
        }

        for (const item of items) {
            if (!item.external_url) continue;
            
            const contentHash = crypto.createHash('sha256').update(item.external_url + item.title).digest('hex');
            
            // Check if exists
            const existing = dbQuery(`SELECT id FROM raw_content WHERE content_hash = '${contentHash}'`);
            if (existing.length > 0) continue;

            const id = crypto.randomUUID();
            const title = (item.title || '').replace(/'/g, "''");
            const raw_html = (item.raw_html || '').replace(/'/g, "''");
            const raw_text = (item.raw_text || '').replace(/'/g, "''");
            const author = (item.author || '').replace(/'/g, "''");
            const url = item.external_url.replace(/'/g, "''");
            
            console.log(`Storing: ${item.title}`);
            dbQuery(`INSERT INTO raw_content (id, source_id, external_url, title, raw_html, raw_text, author, published_at, fetched_at, content_hash, word_count) 
                     VALUES ('${id}', '${source.id}', '${url}', '${title}', '${raw_html}', '${raw_text}', '${author}', '${item.published_at}', datetime('now'), '${contentHash}', ${item.word_count})`);
        }
        
        dbQuery(`UPDATE sources SET last_fetched_at = datetime('now') WHERE id = '${source.id}'`);
    }
    
    console.log("Collector finished.");
}

collect();
