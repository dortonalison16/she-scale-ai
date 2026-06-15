import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { execSync } from 'child_process';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';

import PDFDocument from 'pdfkit';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Force absolute path for static files
const distPath = '/home/team/shared/shescale-platform/dist';
console.log(`[SERVER] Serving static files from: ${distPath}`);
app.use(express.static(distPath));

function dbQuery(sql) {
    try {
        const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`).toString();
        return JSON.parse(output);
    } catch (e) {
        console.error("DB Query Error:", e.message, "SQL:", sql);
        return [];
    }
}

function getRBAC(req) {
    const userId = req.headers['x-user-id'] || 'u1';
    const globalView = req.headers['x-global-view'] === 'true';
    const user = dbQuery(`SELECT role FROM users WHERE id='${userId}'`)[0];
    const role = user?.role || 'Client';
    
    // Only Owners/Admins can actually use global view
    const effectiveGlobal = globalView && (role === 'Owner' || role === 'Admin');
    
    return { userId, role, globalView: effectiveGlobal };
}

// Trends API
app.get('/api/trends/brief', (req, res) => {
    const brief = dbQuery("SELECT * FROM daily_briefs ORDER BY brief_date DESC LIMIT 1");
    if (brief && brief.length > 0) {
        res.json(brief[0]);
    } else {
        res.status(404).json({ error: "No brief found" });
    }
});

app.get('/api/trends/topics', (req, res) => {
    const topics = dbQuery("SELECT topic_name, total_mentions FROM topics ORDER BY total_mentions DESC LIMIT 10");
    res.json(topics);
});

app.get('/api/trends/gaps', (req, res) => {
    const gaps = dbQuery("SELECT * FROM content_gaps ORDER BY opportunity_score DESC");
    res.json(gaps);
});

// Aria AI Coach API
app.post('/api/aria/chat', (req, res) => {
    const { message, context, mode = 'CEO Consulting' } = req.body;
    const msg = message.toLowerCase();
    
    const disclaimer = "\n\n---\n*Aria is an AI strategist. While my logic is based on elite business frameworks, I can make mistakes. Please verify critical facts and financial projections.*";

    // 1. Aria Product Architect
    if (msg.includes('architect') || msg.includes('product idea') || context?.currentStep === 'architect' || msg.includes('explore option')) {
        const niche = context?.niche || "women entrepreneurs";
        const painPoint = context?.painPoint || "scaling operations";
        
        const response = `[${mode} Mode] Welcome to the Product Forge. Let's engineer a high-ticket offer.
Phase 1: Market Niche & Identity.
Phase 2: High-Value Transformation (The 'Magic Pill').
Phase 3: The Ecosystem Ladder (Lead Magnet to High-Ticket).
Phase 4: Pricing & Scarcity Framework.

Based on your niche (${niche}), here are 3 product architectures:
Option 1: The "Scale-Ready" Digital Toolkit ($97)
Option 2: Operations Masterclass ($997)
Option 3: 1:1 Scaling Intensive ($5,000+)

Which would you like to explore?${disclaimer}`;
        
        return res.json({ role: 'aria', content: response, context: { ...context, currentStep: 'architect', niche, painPoint } });
    }

    // Specialty Mode Specifics
    if (mode === 'Ads') {
        const response = `[Ads Expert Mode] Let's look at your traffic strategy. For a high-ticket offer in your niche, I recommend a 'Problem-Agitate-Solution' hook for Meta Ads. 
        
Current Trend: Video ads showing behind-the-scenes operations are converting 30% better than static images. 

What's your current daily budget?${disclaimer}`;
        return res.json({ role: 'aria', content: response });
    }

    if (mode === 'CEO Consulting') {
        const response = `[CEO Consulting Mode] Scaling requires moving from 'Founder-Led' to 'Systems-Led'. 
        
I've reviewed your current operations profile. You're spending too much time on delivery. We need to architect an 'Operations Buffer'. 

Have you documented your core delivery SOP yet?${disclaimer}`;
        return res.json({ role: 'aria', content: response });
    }

    // 2. Content Creation Sprint (Unblocking / Perfectionism)
    if (msg.includes('sprint') || msg.includes('stuck') || msg.includes('writing') || context?.currentStep === 'sprint') {
        const response = `[Sprint Mode] Rules: 45 min timer, no editing, just flow. 

What's the ONE thing your customer needs to know about your current module? 
Write that in 3 sentences. Don't worry about being perfect—done is better than perfect. 

I'll check back in 20 minutes.${disclaimer}`;
        return res.json({ role: 'aria', content: response, context: { ...context, currentStep: 'sprint' } });
    }

    // 3. Sales Page Generator / Headline Lab
    if (msg.includes('sales page') || msg.includes('headline') || context?.currentStep === 'sales-page') {
        if (msg.includes('headline')) {
            const response = `[Scripts Mode] Welcome to the Headline Lab. 80% of readers never get past this line. 
Based on your product, here are my top 3 scores:

1. "Stop Trading Time for Chaos: The Scaling System for Women Founders" (Score: 94%)
2. "Double Your Operations Efficiency Without Adding a Single Employee" (Score: 89%)
3. "The 7-Step Backend Blueprint Every Solopreneur Needs" (Score: 82%)

Which one feels most like your brand voice?${disclaimer}`;
            return res.json({ role: 'aria', content: response, context: { ...context, currentStep: 'sales-page' } });
        }

        const response = `[Marketing Strategy Mode] Let's build your 12-block psychology-driven sales page. 
We'll follow Cialdini's principles. 

Block 1: HERO (Unity + Problem-Agitate-Solution)
Block 2: RECIPROCITY (Free Lead Magnet)
Block 3: LIKING (Your Founder Story)
Block 4: SOCIAL PROOF (Testimonials)

Shall I generate the first 4 blocks of copy for you based on your niche?${disclaimer}`;
        return res.json({ role: 'aria', content: response, context: { ...context, currentStep: 'sales-page' } });
    }

    // Default chat logic
    const response = `[${mode} Mode] That's a great point. As your SheScale coach, I'm monitoring the market trends. Currently, ${message.length > 30 ? "that approach" : message} seems aligned with what's working for high-growth founders. 

What's the biggest hurdle you're facing right now?${disclaimer}`;
    
    res.json({ role: 'aria', content: response });
});

// Budgeting API
app.get('/api/transactions', (req, res) => {
    const { userId, role, globalView } = getRBAC(req);
    let sql = "SELECT * FROM transactions";
    if (!globalView && role === 'Client') {
        sql += ` WHERE user_id = '${userId}'`;
    }
    sql += " ORDER BY created_at DESC";
    const txs = dbQuery(sql);
    res.json(txs);
});

app.post('/api/transactions', (req, res) => {
    const { description, amount, type, category } = req.body;
    const { userId } = getRBAC(req);
    const id = crypto.randomUUID();
    const sql = `INSERT INTO transactions (id, description, amount, type, category, user_id) 
                 VALUES ('${id}', '${description.replace(/'/g, "''")}', ${amount}, '${type}', '${category.replace(/'/g, "''")}', '${userId}')`;
    dbQuery(sql);
    res.json({ id, description, amount, type, category });
});

// Operations Hub Endpoints
app.get('/api/operations/stats', (req, res) => {
    const { userId, role, globalView } = getRBAC(req);
    
    let incomeSql = "SELECT SUM(amount) as total FROM transactions WHERE type='income'";
    let expenseSql = "SELECT SUM(amount) as total FROM transactions WHERE type='expense'";
    let leadSql = "SELECT COUNT(*) as count FROM leads";
    
    if (!globalView) {
        incomeSql += ` AND user_id='${userId}'`;
        expenseSql += ` AND user_id='${userId}'`;
        leadSql += ` WHERE user_id='${userId}'`;
    }

    const income = dbQuery(incomeSql);
    const expenses = dbQuery(expenseSql);
    const leads = dbQuery(leadSql);
    const customers = dbQuery("SELECT COUNT(*) as count FROM users WHERE role='user'");
    
    res.json({
        mrr: (income[0]?.total || 0),
        burn: (expenses[0]?.total || 0),
        profit_margin: income[0]?.total ? ((income[0].total - expenses[0].total) / income[0].total * 100).toFixed(1) : 0,
        leads: leads[0]?.count || 0,
        active_customers: (!globalView && role === 'Client') ? 1 : (customers[0]?.count || 0),
        churn_rate: "3.2"
    });
});

// User API
app.get('/api/users/me', (req, res) => {
    const userId = req.headers['x-user-id'] || 'u1';
    const user = dbQuery(`SELECT * FROM users WHERE id='${userId}'`)[0];
    res.json(user || { id: 'u1', name: 'Founder', role: 'Owner', tier: 'Sprint' });
});

// Logo Lab High-Fidelity (Recraft Integration Simulation)
app.post('/api/generate-logo-pro', (req, res) => {
    const { prompt, colors, style, format } = req.body;
    console.log(`[RECRAFT] Generating ${format} logo with style: ${style}, colors: ${colors.join(', ')}`);
    const color = colors[0] || '#BF00FF';
    const svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <rect width="512" height="512" rx="100" fill="${color}" />
        <text x="50%" y="52%" font-family="Montserrat" font-size="180" font-weight="900" fill="white" text-anchor="middle" dominant-baseline="middle">SS</text>
    </svg>`;
    res.json({ 
        url: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
        revised_prompt: `A professional ${style} logo, featuring ${colors.join(' and ')} tones. ${prompt}`,
        format: format 
    });
});

// SPA catch-all
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
    console.log(`API Server running on http://0.0.0.0:${port}`);
});
