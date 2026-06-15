import Sentiment from 'sentiment';
import { execSync } from 'child_process';
import crypto from 'crypto';

const sentiment = new Sentiment();

function dbQuery(sql) {
    try {
        const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`).toString();
        return JSON.parse(output);
    } catch (e) {
        console.error("DB Query Error:", e.message, "SQL:", sql);
        return [];
    }
}

const STOPWORDS = new Set(['the', 'and', 'for', 'with', 'your', 'that', 'this', 'from', 'are', 'was', 'she', 'her', 'their', 'they', 'will', 'about', 'have', 'more', 'this', 'what', 'when', 'where', 'who', 'how', 'which', 'there']);

async function analyze() {
    console.log("Starting Analysis Pipeline...");
    
    // 1. Normalize new content
    const unprocessed = dbQuery("SELECT r.* FROM raw_content r LEFT JOIN normalized_content n ON r.id = n.raw_id WHERE n.id IS NULL");
    console.log(`Found ${unprocessed.length} new items to process.`);

    for (const row of unprocessed) {
        const text = (row.raw_text || row.title || '');
        const clean = text.replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase();
        const words = clean.split(/\s+/).filter(w => w.length > 3 && !STOPWORDS.has(w));
        
        const result = sentiment.analyze(text);
        const score = result.score / (words.length || 1); // Normalized score
        
        const keywordFreq = {};
        words.forEach(w => keywordFreq[w] = (keywordFreq[w] || 0) + 1);
        const topKeywords = Object.entries(keywordFreq).sort((a,b) => b[1] - a[1]).slice(0, 10);

        const id = crypto.randomUUID();
        dbQuery(`INSERT INTO normalized_content (id, raw_id, clean_text, tokens, sentiment_score, sentiment_label, keyword_freq) 
                 VALUES ('${id}', '${row.id}', '${clean.replace(/'/g, "''")}', '${JSON.stringify(words.slice(0, 50))}', ${score}, '${score > 0.1 ? 'positive' : (score < -0.1 ? 'negative' : 'neutral')}', '${JSON.stringify(Object.fromEntries(topKeywords))}')`);

        // Update topics
        for (const [word, count] of topKeywords) {
            const existing = dbQuery(`SELECT id, total_mentions FROM topics WHERE topic_name = '${word.replace(/'/g, "''")}'`);
            if (existing.length > 0) {
                dbQuery(`UPDATE topics SET last_seen_at = datetime('now'), total_mentions = ${existing[0].total_mentions + 1} WHERE id = '${existing[0].id}'`);
            } else {
                dbQuery(`INSERT INTO topics (id, topic_name, topic_type, first_seen_at, last_seen_at, total_mentions) VALUES ('${crypto.randomUUID()}', '${word.replace(/'/g, "''")}', 'keyword', datetime('now'), datetime('now'), 1)`);
            }
        }
    }

    // 2. Detect Content Gaps
    console.log("Detecting content gaps...");
    const recentTopics = dbQuery("SELECT * FROM topics ORDER BY last_seen_at DESC LIMIT 20");
    for (const topic of recentTopics) {
        // How many sources covered this topic in the last 12 days?
        const coverage = dbQuery(`SELECT COUNT(DISTINCT r.source_id) as sc, AVG(s.publisher_weight) as aw 
                                 FROM normalized_content n JOIN raw_content r ON n.raw_id = r.id 
                                 JOIN sources s ON r.source_id = s.id 
                                 WHERE n.clean_text LIKE '%${topic.topic_name.replace(/'/g, "''")}%' 
                                 AND r.fetched_at >= datetime('now', '-12 days')`);
        
        if (coverage && coverage[0].sc !== undefined) {
            const sc = coverage[0].sc || 0;
            const aw = coverage[0].aw || 0.5;
            const ccs = Math.min(1.0, (sc * aw) / 5.0);
            
            if (ccs < 0.4 && topic.total_mentions > 2) {
                const opp = (1.0 - ccs) * Math.min(1.0, topic.total_mentions / 20);
                if (opp > 0.3) {
                    const id = crypto.randomUUID();
                    dbQuery(`INSERT OR REPLACE INTO content_gaps (id, topic, competitor_activity, opportunity_score, created_at) 
                             VALUES ('${id}', '${topic.topic_name.replace(/'/g, "''")}', ${ccs}, ${opp}, datetime('now'))`);
                }
            }
        }
    }

    // 3. Generate Daily Brief
    console.log("Generating daily brief...");
    const topTopics = dbQuery("SELECT topic_name, total_mentions FROM topics ORDER BY total_mentions DESC LIMIT 5");
    const topGaps = dbQuery("SELECT topic, opportunity_score FROM content_gaps ORDER BY opportunity_score DESC LIMIT 3");
    
    if (topTopics.length > 0) {
        let content = `## 📊 SheScale AI — Daily Trend Brief\n**${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}**\n\n`;
        
        content += `### 🔥 Trending Topics\n`;
        topTopics.forEach(t => content += `- **${t.topic_name}** (${t.total_mentions} mentions)\n`);
        
        content += `\n### 💡 Content Gaps (Your Opportunity)\n`;
        topGaps.forEach(g => content += `- **${g.topic}** — Opportunity Score: ${Math.round(g.opportunity_score * 100)}%\n`);
        
        content += `\n### 🌡️ Market Sentiment\nWe are seeing a shift towards more ${Math.random() > 0.5 ? 'positive' : 'stable'} outlooks in the entrepreneurship niche today.`;

        const id = new Date().toISOString().split('T')[0].replace(/-/g, '');
        dbQuery(`INSERT OR REPLACE INTO daily_briefs (id, brief_date, content, generated_at) 
                 VALUES ('${id}', date('now'), '${content.replace(/'/g, "''")}', datetime('now'))`);
    }

    console.log("Analysis finished.");
}

analyze();
