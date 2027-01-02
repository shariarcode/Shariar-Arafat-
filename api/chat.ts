import type { VercelRequest, VercelResponse } from '@vercel/node';

// DR. DOOM portfolio assistant.
// - Answers visitor questions about Shariar (OpenRouter free router, with
//   fallbacks so a retired model id can never 404 the chat again).
// - Notes every question + answer in Supabase `assistant_messages`
//   (source: 'portfolio-assistant') so Shariar can be told later and the
//   Website Messages space can show them.
// - If the AI service is unavailable, a local knowledge fallback still
//   answers instead of showing an error.

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

interface PortfolioData {
    userName: string;
    userEmail: string;
    userLocation: string;
    heroSubheading: string;
    heroRoles: string[];
    careerObjective: string;
    expertiseAreas: { name: string }[];
    skillsData: { technologies: string[] }[];
    projectsData: { title: string }[];
    aiSettings?: {
        enabled: boolean;
        systemInstruction: string;
        welcomeMessage: string;
        quickReplies: string[];
        personalInfo?: string;
    };
}

const rateLimit = new Map<string, { count: number; lastRequest: number }>();
const LIMIT = 10;
const WINDOW = 60 * 1000;

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const userLimit = rateLimit.get(ip);
    if (!userLimit || now - userLimit.lastRequest > WINDOW) {
        rateLimit.set(ip, { count: 1, lastRequest: now });
        return false;
    }
    if (userLimit.count >= LIMIT) return true;
    userLimit.count++;
    return false;
}

const FALLBACK_SUPABASE_URL = 'https://wwsmtyiriukvyzbaikma.supabase.co';

async function noteMessage(question: string, answer: string): Promise<boolean> {
    try {
        const supabaseUrl =
            process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || FALLBACK_SUPABASE_URL;
        const anonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
        if (!anonKey) return false;
        const res = await fetch(`${supabaseUrl}/rest/v1/assistant_messages`, {
            method: 'POST',
            headers: {
                apikey: anonKey,
                Authorization: `Bearer ${anonKey}`,
                'Content-Type': 'application/json',
                Prefer: 'return=minimal',
            },
            body: JSON.stringify({
                question: question.slice(0, 2000),
                answer: answer.slice(0, 4000),
                source: 'portfolio-assistant',
            }),
        });
        return res.ok;
    } catch {
        return false;
    }
}

async function notifyByEmail(question: string, answer: string, toEmail: string): Promise<void> {
    try {
        const key = process.env.WEB3FORMS_ACCESS_KEY;
        if (!key) return;
        await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: key,
                name: 'DR. DOOM — Portfolio Assistant',
                email: toEmail,
                subject: 'New message on your portfolio assistant',
                message: `A visitor asked your portfolio assistant:\n\n"${question}"\n\nDR. DOOM replied:\n\n${answer}\n\nThe message is also noted in your Website Messages.`,
                botcheck: false,
            }),
        });
    } catch {
        // Email is a bonus; the Supabase note is the record.
    }
}

function localFallback(question: string, p: PortfolioData, skillsText: string, projectsText: string): string {
    const q = question.toLowerCase();
    if (/\b(hi|hello|hey|assalamu|salam)\b/.test(q)) {
        return `Hello! I'm DR. DOOM, ${p.userName}'s assistant. Ask me about his skills, projects, German learning, or how to contact him.`;
    }
    if (/skill|technolog|stack|expert/.test(q)) {
        return `${p.userName}'s skills include: ${skillsText}. He is ${p.heroRoles.join(', ')}.`;
    }
    if (/project|work|portfolio|built|app|website/.test(q)) {
        return `Some of ${p.userName}'s projects: ${projectsText}. You can see them in the Work section of this site.`;
    }
    if (/german|deutsch|a1|language/.test(q)) {
        return `${p.userName} is learning German (A1) and runs "Deutsch Learning by Shariar" with daily lessons, quizzes and visa updates in Bangla. See the German and Course sections here.`;
    }
    if (/contact|email|hire|job|reach|message/.test(q)) {
        return `You can reach ${p.userName} at ${p.userEmail} (${p.userLocation}), or use the Contact form on this page. I've noted your message for him.`;
    }
    if (/who|about|shariar/.test(q)) {
        return `${p.userName} — ${p.heroSubheading} ${p.careerObjective}`;
    }
    return `Thanks for your message! I've noted it for ${p.userName} and he'll be told about it. Meanwhile, ask me about his skills, projects, German learning, or contact details.`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const ip = (req.headers['x-forwarded-for'] as string) || 'anonymous';
    if (isRateLimited(ip)) {
        return res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
    }

    try {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: 'Invalid request body' });
        }
        const { history, portfolioData } = req.body as {
            history: ChatMessage[];
            portfolioData: PortfolioData;
        };
        if (!Array.isArray(history) || !portfolioData) {
            return res.status(400).json({ error: 'Invalid request body' });
        }

        let validContents = history.filter(
            (m) => m && typeof m.text === 'string' && m.text.trim().length > 0,
        );
        if (validContents.length > 0 && validContents[0].role === 'model') {
            validContents = validContents.slice(1);
        }
        if (validContents.length === 0) {
            return res.status(400).json({ error: 'No user message to process.' });
        }
        const question = validContents[validContents.length - 1].text.trim().slice(0, 2000);

        const expertiseText = (portfolioData.expertiseAreas || []).map((a) => a.name).join(', ');
        const skillsText = [
            ...new Set((portfolioData.skillsData || []).flatMap((s) => s.technologies || [])),
        ].join(', ');
        const projectsText = (portfolioData.projectsData || []).map((p) => p.title).join(', ');

        const persona = `You are DR. DOOM, the AI assistant on Shariar Arafat's portfolio website. Answer visitor questions about Shariar using only the context below. Keep answers concise, friendly and conversational. Reply in the visitor's language (English or Bangla). If a visitor leaves a message for Shariar, confirm it has been noted and he will be told. Never invent facts, stats or contact details beyond the context. If you don't know, say so and suggest the Contact form.

CONTEXT ABOUT SHARIAR ARAFAT:
- Name: ${portfolioData.userName}
- Summary: ${portfolioData.heroSubheading}
- Roles: ${(portfolioData.heroRoles || []).join(', ')}
- Goal: ${portfolioData.careerObjective}
- Expertise: ${expertiseText}
- Skills & Technologies: ${skillsText}
- Key Projects: ${projectsText}
- Contact: ${portfolioData.userEmail}, located in ${portfolioData.userLocation}
- He is learning German A1 and runs "Deutsch Learning by Shariar" (daily Bangla German lessons, quizzes and visa updates).`;

        const personalInfo = portfolioData.aiSettings?.personalInfo;
        const finalInstruction = personalInfo
            ? `${persona}\n\nADDITIONAL KNOWLEDGE ABOUT SHARIAR:\n${personalInfo}`
            : persona;

        let replyText: string | null = null;

        let apiKey = process.env.OPENROUTER_API_KEY || process.env.VITE_OPENROUTER_API_KEY;
        if (apiKey) apiKey = apiKey.replace(/^"|"$/g, '').replace(/\\n/g, '').trim();

        if (apiKey) {
            try {
                const openRouterRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${apiKey}`,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': 'https://shariar-arafat-portfolio.vercel.app',
                        'X-Title': 'DR. DOOM Portfolio Assistant',
                    },
                    body: JSON.stringify({
                        // Free router first: it always points at a live free
                        // model, so a retired model id cannot 404 again.
                        models: [
                            'openrouter/free',
                            'nvidia/nemotron-3.5-lightning:free',
                            'nvidia/nemotron-3-ultra-550b-a55b:free',
                        ],
                        messages: [
                            { role: 'system', content: finalInstruction },
                            ...validContents.slice(-10).map((msg) => ({
                                role: msg.role === 'model' ? 'assistant' : 'user',
                                content: msg.text.slice(0, 2000),
                            })),
                        ],
                        stream: false,
                        max_tokens: 500,
                    }),
                });
                if (openRouterRes.ok) {
                    const data = await openRouterRes.json();
                    replyText = data.choices?.[0]?.message?.content?.trim() || null;
                } else {
                    console.error('OpenRouter error status:', openRouterRes.status);
                }
            } catch (err) {
                console.error('OpenRouter request failed:', err);
            }
        }

        if (!replyText) {
            replyText = localFallback(question, portfolioData, skillsText, projectsText);
        }

        const noted = await noteMessage(question, replyText);
        // Tell Shariar by email too (best effort, never blocks the reply).
        await notifyByEmail(question, replyText, portfolioData.userEmail);

        return res.status(200).json({ reply: replyText, noted });
    } catch (error) {
        console.error('Error in chat API:', error);
        return res.status(200).json({
            reply: "Thanks for your message! I've noted it for Shariar. You can also reach him through the Contact form on this page.",
            noted: false,
        });
    }
}
