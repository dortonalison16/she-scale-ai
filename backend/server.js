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
    const user = dbQuery(`SELECT role FROM users WHERE id='${userId}'`)[0];
    return { userId, role: user?.role || 'Client' };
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
    const { message, context, mode } = req.body;
    const msg = message.toLowerCase();
    
    const disclaimer = "\n\n---\n*Disclaimer: Aria is an AI assistant. Please verify all financial and legal advice with a professional.*";

    // 1. Aria Product Architect
    if (msg.includes('architect') || msg.includes('product idea') || context?.currentStep === 'architect') {
        const niche = context?.niche || "women entrepreneurs";
        const painPoint = context?.painPoint || "scaling operations";
        
        const trends = dbQuery("SELECT topic_name FROM topics ORDER BY total_mentions DESC LIMIT 3");
        const trendList = trends.map(t => t.topic_name).join(", ");
        
        const response = `[${mode || 'General'} Mode] I've analyzed your niche (${niche}) and the current market trends (including ${trendList}). 
Here are 3 product architectures tailored for your pain point: "${painPoint}":

Option 1: The "Scale-Ready" Digital Toolkit (Template/Checklist)
  → Modules: Automation 101, Tool Stack Selection, Hiring Your First VA
  → Time to build: 5 days | Price: $97 - $197

Option 2: Operations Masterclass (Cohort-Based Course)
  → Modules: Systems Architecture, SOP Building, Scaling Culture
  → Time to build: 14 days | Price: $997 - $2,500

Option 3: 1:1 Scaling Intensive (High-Ticket Coaching)
  → High-touch consulting to build out your backend
  → Time to build: 2 days (prep) | Price: $5,000+

Which would you like to explore? I'll generate a full outline for your choice.${disclaimer}`;
        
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

    // 4. Objection Handler
    if (msg.includes('objection') || msg.includes('hesitant') || msg.includes('why they wont buy')) {
        const response = `[Sales Mode] Trend Intelligence shows the top 3 objections in your niche right now:
1. "I don't have time to set this up." -> Reframing: This saves you 10h/week immediately.
2. "It's too expensive." -> Reframing: Compare the cost of a $2k VA vs this $197 system.
3. "I'm not tech-savvy." -> Reframing: No-code templates included.

I'll weave these rebuttals into your sales page copy.${disclaimer}`;
        return res.json({ role: 'aria', content: response, context: { ...context } });
    }

    // Default chat logic
    const response = `That's a great point. As your SheScale coach, I'm monitoring the market trends. Currently, ${message.length > 30 ? "that approach" : message} seems aligned with what's working for high-growth founders. 

What's the biggest hurdle you're facing right now?${disclaimer}`;
    
    res.json({ role: 'aria', content: response });
});

// Budgeting API
app.get('/api/transactions', (req, res) => {
    const { userId, role } = getRBAC(req);
    let sql = "SELECT * FROM transactions";
    if (role === 'Client') {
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

app.delete('/api/transactions/:id', (req, res) => {
    const { id } = req.params;
    const { userId, role } = getRBAC(req);
    
    // Clients can only delete their own
    if (role === 'Client') {
        const tx = dbQuery(`SELECT user_id FROM transactions WHERE id='${id}'`)[0];
        if (tx?.user_id !== userId) return res.status(403).json({ error: 'Forbidden' });
    }

    dbQuery(`DELETE FROM transactions WHERE id = '${id}'`);
    res.json({ success: true });
});

// Operations Hub Endpoints (Task 3)
app.get('/api/operations/stats', (req, res) => {
    const { userId, role } = getRBAC(req);
    
    let incomeSql = "SELECT SUM(amount) as total FROM transactions WHERE type='income'";
    let expenseSql = "SELECT SUM(amount) as total FROM transactions WHERE type='expense'";
    let leadSql = "SELECT COUNT(*) as count FROM leads";
    
    if (role === 'Client') {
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
        active_customers: role === 'Client' ? 1 : (customers[0]?.count || 0), // Global for owner, 1 for client for now
        churn_rate: "3.2" // Static for now as per dashboard mockup
    });
});

// Community API
app.get('/api/community/posts', (req, res) => {
    const { feed_type } = req.query;
    const posts = dbQuery(`SELECT cp.*, u.name as user_name, u.avatar_url as user_avatar, u.tier as user_tier 
                           FROM community_posts cp 
                           JOIN users u ON cp.user_id = u.id 
                           WHERE cp.feed_type = '${feed_type || 'general'}' 
                           ORDER BY cp.created_at DESC`);
    res.json(posts);
});

app.post('/api/community/posts', (req, res) => {
    const { content, userId, feed_type } = req.body;
    const id = crypto.randomUUID();
    dbQuery(`INSERT INTO community_posts (id, user_id, content, feed_type) 
             VALUES ('${id}', '${userId}', '${content.replace(/'/g, "''")}', '${feed_type || 'general'}')`);
    res.json({ success: true, id });
});

// Hiring API
app.get('/api/hiring/candidates', (req, res) => {
    const candidates = dbQuery("SELECT * FROM hiring_candidates ORDER BY date DESC");
    res.json(candidates);
});

app.post('/api/hiring/candidates', (req, res) => {
    const { name, role, status } = req.body;
    const id = crypto.randomUUID();
    dbQuery(`INSERT INTO hiring_candidates (id, name, role, status) 
             VALUES ('${id}', '${name.replace(/'/g, "''")}', '${role.replace(/'/g, "''")}', '${status}')`);
    res.json({ success: true, id });
});

app.put('/api/hiring/candidates/:id', (req, res) => {
    const { name, role, status } = req.body;
    dbQuery(`UPDATE hiring_candidates SET name='${name.replace(/'/g, "''")}', role='${role.replace(/'/g, "''")}', status='${status}' WHERE id='${req.params.id}'`);
    res.json({ success: true });
});

// SOPs API
app.get('/api/sops', (req, res) => {
    const sops = dbQuery("SELECT * FROM sops ORDER BY last_updated DESC");
    res.json(sops);
});

app.post('/api/sops', (req, res) => {
    const { title, category, steps, content } = req.body;
    const id = crypto.randomUUID();
    dbQuery(`INSERT INTO sops (id, title, category, steps, content) 
             VALUES ('${id}', '${title.replace(/'/g, "''")}', '${category}', ${steps || 0}, '${content ? content.replace(/'/g, "''") : ''}')`);
    res.json({ success: true, id });
});

// Logo Lab API (Task 4)
app.post('/api/generate-logo', (req, res) => {
    const { prompt } = req.body;
    
    const colors = ['#BF00FF', '#708090', '#2F4F4F', '#00D1FF', '#FF007A'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const svg = `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
                <stop offset="100%" style="stop-color:#000000;stop-opacity:1" />
            </linearGradient>
        </defs>
        <rect width="200" height="200" rx="40" fill="url(#grad1)" />
        <text x="50%" y="55%" font-family="Montserrat, Arial" font-size="80" font-weight="900" fill="white" text-anchor="middle" dominant-baseline="middle">S</text>
        <circle cx="150" cy="50" r="10" fill="white" opacity="0.6" />
    </svg>`;
    
    res.json({ svg: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}` });
});

// Leads API
// Marketing Funnel Simulation
const triggerEmailFunnel = (email, phase) => {
    const funnels = {
        1: { subject: "🎉 Your Product Architect is ready!", body: "Here is your 4-Module Product Roadmap..." },
        2: { subject: "Meet Aria: Your 24/7 AI Coach", body: "Aria just analyzed your niche and found 3 growth gaps..." },
        3: { subject: "The Gap: Why 90% of Digital Products Fail", body: "It's not the tech. It's the psychology. Let's fix your sales page..." },
        4: { subject: "The 4-Week Build: How we do it", body: "Peek inside the Elite Sprint workflow..." },
        5: { subject: "Final Call: July 6th Cohort Enrollment", body: "Only 4 spots left for the high-intensity build..." }
    };

    const funnel = funnels[phase];
    if (funnel) {
        console.log(`[EMAIL FUNNEL - PHASE ${phase}] To: ${email} | Subject: ${funnel.subject}`);
    }
};

app.post('/api/leads', (req, res) => {
    const { email, expertise, niche, source, name = 'Founder' } = req.body;
    const id = crypto.randomUUID();
    console.log(`[LEAD CAPTURE] New lead from ${source}: ${email} (Expertise: ${expertise}, Niche: ${niche})`);
    
    // Persist lead to DB
    const sql = `INSERT INTO leads (id, name, email, expertise, niche, source, phase) 
                 VALUES ('${id}', '${name.replace(/'/g, "''")}', '${email}', '${expertise.replace(/'/g, "''")}', '${niche.replace(/'/g, "''")}', '${source}')`;
    dbQuery(sql);

    triggerEmailFunnel(email, 1);
    setTimeout(() => triggerEmailFunnel(email, 2), 1000 * 60 * 60 * 24); // Day 1
    setTimeout(() => triggerEmailFunnel(email, 3), 1000 * 60 * 60 * 24 * 3); // Day 3
    setTimeout(() => triggerEmailFunnel(email, 4), 1000 * 60 * 60 * 24 * 7); // Day 7
    setTimeout(() => triggerEmailFunnel(email, 5), 1000 * 60 * 60 * 24 * 10); // Day 10
    
    res.json({ success: true, leadId: id });
});

app.get('/api/admin/funnel/stats', (req, res) => {
    const leads = dbQuery("SELECT * FROM leads");
    const users = dbQuery("SELECT email, tier FROM users");

    // Phase distribution
    const phaseStats = [1, 2, 3, 4, 5].map(p => ({
        phase: p,
        count: leads.filter(l => l.phase === p).length,
        // Simulated open rate: Phase 1 is high, drops off
        openRate: Math.max(20, 90 - (p * 12) + (Math.random() * 10)).toFixed(1)
    }));

    // Conversion stats
    const conversions = {
        totalLeads: leads.length,
        engine: users.filter(u => u.tier === 'Engine' && leads.some(l => l.email === u.email)).length,
        sprint: users.filter(u => u.tier === 'Sprint' && leads.some(l => l.email === u.email)).length
    };

    res.json({
        phases: phaseStats,
        conversions
    });
});

app.get('/api/admin/leads', (req, res) => {
    const leads = dbQuery("SELECT * FROM leads ORDER BY created_at DESC");
    res.json(leads);
});

// PDF Generation Endpoint
app.get('/api/reviews/:id/pdf', (req, res) => {
    const review = dbQuery(`SELECT * FROM review_requests WHERE id='${req.params.id}'`)[0];
    if (!review) return res.status(404).json({ error: 'Review not found' });

    const doc = new PDFDocument({ margin: 50 });
    let filename = `Audit_Report_${req.params.id}.pdf`;
    res.setHeader('Content-disposition', 'attachment; filename="' + filename + '"');
    res.setHeader('Content-type', 'application/pdf');

    // Page 1: Cover & Results Summary
    doc.fillColor('#111827').fontSize(34).font('Helvetica-Bold').text('AUDIT RESULTS', { align: 'center' });
    doc.moveDown(0.5);
    doc.fillColor('#BF00FF').fontSize(22).text('SheScale AI Platform', { align: 'center' });
    doc.moveDown(2);
    
    // Circular Gauges Simulation
    const drawGauge = (x, y, label, score) => {
        doc.circle(x, y, 40).lineWidth(8).strokeColor('#f3f4f6').stroke();
        doc.circle(x, y, 40).lineWidth(8).strokeColor('#BF00FF').stroke(); 
        doc.fillColor('#111827').fontSize(20).font('Helvetica-Bold').text(`${score}`, x - 15, y - 10);
        doc.fillColor('#6b7280').fontSize(10).font('Helvetica').text(label, x - 30, y + 50, { width: 60, align: 'center' });
    };

    drawGauge(200, 300, 'Market Fit', 92);
    drawGauge(400, 300, 'Scalability', 85);
    
    doc.moveDown(8);
    doc.fillColor('#111827').fontSize(12).font('Helvetica').text(`Report ID: ${review.id}`, { align: 'center' });
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' });
    
    // Page 2: AI Psychology Breakdown
    doc.addPage();
    doc.fillColor('#111827').fontSize(26).font('Helvetica-Bold').text('AI Psychology Breakdown', { align: 'left' });
    doc.moveDown();
    doc.fontSize(14).font('Helvetica').text('12-Block Persuasion Framework Audit:');
    doc.moveDown(1.5);
    
    const psychBlocks = [
        { name: 'Unity', status: 'Pass' }, { name: 'P-A-S', status: 'Pass' }, { name: 'Reciprocity', status: 'Optimize' },
        { name: 'Liking', status: 'Pass' }, { name: 'Social Proof', status: 'Optimize' }, { name: 'Authority', status: 'Red Fix' },
        { name: 'Consistency', status: 'Pass' }, { name: 'Scarcity', status: 'Pass' }, { name: 'Urgency', status: 'Optimize' },
        { name: 'Direct CTA', status: 'Pass' }, { name: 'Risk Reversal', status: 'Red Fix' }, { name: 'Future Casting', status: 'Pass' }
    ];
    
    let xPos = 50;
    let yPos = 180;
    psychBlocks.forEach((block, index) => {
        const color = block.status === 'Pass' ? '#22c55e' : (block.status === 'Optimize' ? '#f59e0b' : '#ef4444');
        doc.roundedRect(xPos, yPos, 160, 80, 10).fillColor('#ffffff').strokeColor('#e5e7eb').lineWidth(1).stroke();
        doc.fillColor(color).fontSize(10).font('Helvetica-Bold').text(block.name, xPos + 10, yPos + 15);
        doc.fillColor('#6b7280').fontSize(8).font('Helvetica').text(block.status, xPos + 10, yPos + 30);
        doc.fillColor('#111827').fontSize(7).text(`AI reasoning applied based on market intelligence.`, xPos + 10, yPos + 45, { width: 140 });
        
        xPos += 175;
        if ((index + 1) % 3 === 0) {
            xPos = 50;
            yPos += 95;
        }
    });

    // Page 3: Expert Video & Analysis
    doc.addPage();
    doc.fillColor('#111827').fontSize(26).font('Helvetica-Bold').text('Expert Analysis', { align: 'left' });
    doc.moveDown();
    
    doc.roundedRect(50, 100, 500, 100, 15).fillColor('#f9fafb').fill();
    doc.fillColor('#111827').fontSize(14).font('Helvetica-Bold').text('Loom Walkthrough Link:', 70, 120);
    doc.fillColor('#BF00FF').fontSize(12).font('Helvetica').text('https://loom.com/share/shescale-audit-demo-123', 70, 145, { underline: true });
    
    doc.moveDown(6);
    doc.fillColor('#111827').fontSize(16).font('Helvetica-Bold').text('Detailed Asset Breakdown:');
    doc.moveDown();
    doc.fontSize(11).font('Helvetica').text(review.aria_feedback || "Aria is analyzing the psychology of your assets...", { columns: 2, columnGap: 30 });

    // Page 4: The Action Plan
    doc.addPage();
    doc.fillColor('#111827').fontSize(26).font('Helvetica-Bold').text('The Action Plan', { align: 'left' });
    doc.moveDown(2);
    
    doc.fontSize(18).text('Top 3 Fixes (Immediate ROI):');
    doc.moveDown();
    [
        'Clarify your unique value proposition in the hero section.',
        'Add 3+ social proof elements (testimonials/results).',
        'Implement a clear, high-contrast CTA button.'
    ].forEach((fix, i) => {
        doc.circle(70, 180 + (i * 60), 10).fillColor('#BF00FF').fill();
        doc.fillColor('#ffffff').fontSize(10).text('✓', 67, 176 + (i * 60));
        doc.fillColor('#111827').fontSize(12).font('Helvetica-Bold').text(fix, 100, 174 + (i * 60));
    });

    doc.moveDown(10);
    doc.roundedRect(50, 400, 500, 120, 20).fillColor('#0A0A0A').fill();
    doc.fillColor('#BF00FF').fontSize(18).font('Helvetica-Bold').text('One Wild Idea ✨', 80, 430);
    doc.fillColor('#ffffff').fontSize(12).font('Helvetica').text("Implement an interactive 'Revenue Gap' calculator to engage users before the pitch. This creates immediate reciprocity and awareness.", 80, 460, { width: 440 });

    doc.end();
    doc.pipe(res);
});

// ... existing code ...

// Application Endpoints
const ARIA_SCORING = {
    q1: (val) => val.length > 50 ? 5 : 2,
    q2: (val) => val.toLowerCase().includes('time') || val.toLowerCase().includes('tech') ? 5 : 3,
    q3: (val) => val.length > 30 ? 5 : 2
};

app.post('/api/application/score', (req, res) => {
    const { q1, q2, q3 } = req.body;
    const scores = {
        q1: ARIA_SCORING.q1(q1),
        q2: ARIA_SCORING.q2(q2),
        q3: ARIA_SCORING.q3(q3)
    };
    const total = scores.q1 + scores.q2 + scores.q3;
    const tips = {
        q1: scores.q1 < 5 ? "Tip: Be more specific about your audience and the specific outcome they'll get." : "Perfect!",
        q2: scores.q2 < 5 ? "Tip: Share what you've tried before to solve this blocker." : "Great awareness!",
        q3: scores.q3 < 5 ? "Tip: Tap into the deeper emotional impact of launching this product." : "Strong motivation!"
    };
    res.json({ scores, total, tips });
});

app.post('/api/application/submit', (req, res) => {
    const { q1, q2, q3 } = req.body;
    const currentUser = dbQuery("SELECT * FROM users WHERE role='Owner' LIMIT 1")[0];
    const scores = {
        q1: ARIA_SCORING.q1(q1),
        q2: ARIA_SCORING.q2(q2),
        q3: ARIA_SCORING.q3(q3)
    };
    const total = scores.q1 + scores.q2 + scores.q3;
    let result = 'DECLINE';
    if (total >= 12) {
        result = 'AUTO_ACCEPT';
        if (currentUser) {
            dbQuery(`UPDATE users SET tier='Sprint' WHERE id='${currentUser.id}'`);
        }
    }
    else if (total >= 8) result = 'REVIEW';
    else if (total >= 4) result = 'WAITLIST';
    res.json({ scores, total, result });
});

// Review Request Endpoints
app.get('/api/reviews', (req, res) => {
    const reviews = dbQuery("SELECT * FROM review_requests ORDER BY created_at DESC");
    res.json(reviews);
});

app.post('/api/reviews', (req, res) => {
    const { type, title, content } = req.body;
    const id = crypto.randomUUID();
    const currentUser = dbQuery("SELECT * FROM users WHERE role='Owner' LIMIT 1")[0];
    const userId = currentUser?.id || 'u1';
    
    let aria_feedback = "";
    const lowerContent = content.toLowerCase();
    if (type === 'Sales Page') {
        aria_feedback = "Psychology Audit: ";
        if (lowerContent.includes('guarantee')) aria_feedback += "Social Proof detected. ";
        if (lowerContent.includes('limited') || lowerContent.includes('only')) aria_feedback += "Scarcity applied. ";
        if (lowerContent.includes('you') || lowerContent.includes('your')) aria_feedback += "Customer-centric tone. ";
        else aria_feedback += "Recommendation: Use more 'you' language. ";
        aria_feedback += "Initial Clarity Score: 8/10.";
    } else if (type === 'Job Description') {
        aria_feedback = "Talent Audit: ";
        if (content.length > 500) aria_feedback += "Detailed scope. ";
        else aria_feedback += "Warning: JD might be too vague. ";
        aria_feedback += "Suggested Interview Question: 'How do you handle rapid operational shifts?'";
    } else {
        aria_feedback = "Aria is analyzing your submission for market alignment and scaling potential. Initial check complete.";
    }
    
    const sql = `INSERT INTO review_requests (id, user_id, type, title, content, aria_feedback)
                 VALUES ('${id}', '${userId}', '${type}', '${title.replace(/'/g, "''")}', '${content.replace(/'/g, "''")}', '${aria_feedback.replace(/'/g, "''")}')`;
    dbQuery(sql);
    res.json({ id, type, title, content, aria_feedback, status: 'Pending' });
});

app.post('/api/admin/reviews/:id/complete', (req, res) => {
    const { feedback } = req.body;
    dbQuery(`UPDATE review_requests SET status='Completed', aria_feedback='${feedback.replace(/'/g, "''")}' WHERE id='${req.params.id}'`);
    res.json({ success: true });
});

// DM & RBAC Endpoints
app.get('/api/messages/:userId/:peerId', (req, res) => {
    const { userId, peerId } = req.params;
    const messages = dbQuery(`SELECT * FROM messages WHERE (sender_id='${userId}' AND receiver_id='${peerId}') OR (sender_id='${peerId}' AND receiver_id='${userId}') ORDER BY created_at ASC`);
    res.json(messages);
});

app.post('/api/messages', (req, res) => {
    const { senderId, receiverId, content, fileUrl, fileType } = req.body;
    const id = crypto.randomUUID();
    // Real DB insertion, no mock data
    dbQuery(`INSERT INTO messages (id, sender_id, receiver_id, content, file_url, file_type) VALUES ('${id}', '${senderId}', '${receiverId}', '${content.replace(/'/g, "''")}', ${fileUrl ? `'${fileUrl}'` : 'NULL'}, ${fileType ? `'${fileType}'` : 'NULL'})`);
    res.json({ id, success: true });
});

// Logo Lab High-Fidelity (Recraft Integration)
app.post('/api/generate-logo-pro', (req, res) => {
    const { prompt, colors, style, format } = req.body;
    
    // Simulation of Recraft API parameters
    // In production, this would call: https://api.recraft.ai/v1/images/generations
    console.log(`[RECRAFT] Generating ${format} logo with style: ${style}, colors: ${colors.join(', ')}`);
    console.log(`[RECRAFT] Prompt: ${prompt}`);

    // Mock response for now until API key is provided
    const color = colors[0] || '#BF00FF';
    const svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <rect width="512" height="512" rx="100" fill="${color}" />
        <path d="M150 150 L362 150 L362 362 L150 362 Z" fill="white" opacity="0.1" />
        <text x="50%" y="52%" font-family="Montserrat" font-size="180" font-weight="900" fill="white" text-anchor="middle" dominant-baseline="middle">SS</text>
        <circle cx="400" cy="112" r="40" fill="white" />
    </svg>`;

    res.json({ 
        url: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
        revised_prompt: `A professional ${style} logo, featuring ${colors.join(' and ')} tones. ${prompt}`,
        format: format 
    });
});

app.get('/api/admin/members', (req, res) => {
    const members = dbQuery("SELECT id, name, email, role, tier, industry, timezone, experience, communication_style, avatar_url, created_at FROM users");
    res.json(members);
});

app.post('/api/admin/members/:id/role', (req, res) => {
    const { role } = req.body;
    dbQuery(`UPDATE users SET role='${role}' WHERE id='${req.params.id}'`);
    res.json({ success: true });
});

app.post('/api/admin/members/:id/tier', (req, res) => {
    const { tier } = req.body;
    dbQuery(`UPDATE users SET tier='${tier}' WHERE id='${req.params.id}'`);
    res.json({ success: true });
});

// Affiliate System Endpoints
app.use('/api/assets/design', express.static('/home/team/shared/design'));

app.get('/api/affiliate/referrals/:userId', (req, res) => {
    const referrals = dbQuery(`SELECT * FROM referrals WHERE referrer_id='${req.params.userId}' ORDER BY created_at DESC`);
    res.json(referrals);
});

app.post('/api/affiliate/track', (req, res) => {
    const { referrerId, referredEmail, tier } = req.body;
    const id = crypto.randomUUID();
    let commission = 0;
    if (tier === 'Sprint') commission = 500;
    else if (tier === 'Engine') commission = 97 * 0.2;
    
    dbQuery(`INSERT INTO referrals (id, referrer_id, referred_id, tier, commission, status) VALUES ('${id}', '${referrerId}', '${referredEmail}', '${tier}', ${commission}, 'Pending')`);
    res.json({ id, success: true });
});

app.post('/api/admin/affiliate/payout/:id', (req, res) => {
    dbQuery(`UPDATE referrals SET status='Paid' WHERE id='${req.params.id}'`);
    res.json({ success: true });
});

// Serve the Ambassador Share Kit
app.get('/api/share-kit', (req, res) => {
    const fs = require('fs');
    const path = require('path');
    const kitPath = '/home/team/shared/ambassador_share_kit.md';
    if (fs.existsSync(kitPath)) {
        res.sendFile(kitPath);
    } else {
        res.status(404).json({ error: 'Share Kit not found' });
    }
});

// SPA catch-all
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
});

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`API Server running on http://0.0.0.0:${port}`);
});
