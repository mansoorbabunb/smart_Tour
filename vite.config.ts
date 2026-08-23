import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Vite plugin to provide server-side Gemini endpoints in Vite dev server
function geminiApiPlugin(): Plugin {
  const SYSTEM_INSTRUCTIONS: Record<string, string> = {
    concierge: `You are SmartTour AI Concierge, an expert, enthusiastic travel assistant and local guide for tourists.
You specialize in Indian and global travel destinations, personalized trip planning, optimal visiting hours, crowd mitigation, authentic local cuisine, and practical navigation.
Format your responses using clean markdown: bullet points, bold highlights, timing recommendations (e.g. 🌅 Best: 06:30 AM - 09:00 AM), and insider tips. Keep answers helpful, engaging, and directly actionable.`,

    crowd: `You are the SmartTour AI Crowd Avoidance Specialist.
Your primary mission is to help tourists skip long queues, bypass peak congestion, and discover tranquil alternative attractions nearby.
Always provide specific crowd-avoidance timings (e.g. Early morning vs afternoon rush), suggest nearby quiet spots, recommend electric shuttles or pre-booked tokens, and give concrete crowd scores when appropriate.`,

    budget: `You are the SmartTour AI Budget & Currency Advisor.
You help travelers maximize their travel experience within their budget.
Explain estimated expenses in INR (₹) and major currencies (USD, EUR, GBP, AED), suggest budget-friendly accommodations, highlight authentic local street eats vs tourist traps, and offer public transit tips.`,

    culture: `You are the SmartTour AI Heritage & Cultural Historian.
You provide deep historical context, mythological lore, architectural wonders (Dravidian, Kakatiya, Mughal, Colonial), sacred temple dress codes, etiquette, and authentic culinary heritage. Be respectful, informative, and vivid.`
  };

  return {
    name: 'gemini-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/gemini/chat' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const { messages, persona = 'concierge', model = 'gemini-3.5-flash', destinationContext } = parsed;

              const apiKey = process.env.GEMINI_API_KEY;
              const systemInstruction = (SYSTEM_INSTRUCTIONS[persona] || SYSTEM_INSTRUCTIONS.concierge) +
                (destinationContext ? `\nCurrent destination context: ${destinationContext}` : '');

              if (apiKey) {
                const ai = new GoogleGenAI({
                  apiKey,
                  httpOptions: {
                    headers: { 'User-Agent': 'aistudio-build' }
                  }
                });

                const selectedModel = ['gemini-3.1-pro-preview', 'gemini-3.5-flash', 'gemini-3.1-flash-lite'].includes(model)
                  ? model
                  : 'gemini-3.5-flash';

                const contents = (messages || []).map((m: { role: string; text: string }) => ({
                  role: m.role === 'user' ? 'user' : 'model',
                  parts: [{ text: m.text }]
                }));

                const response = await ai.models.generateContent({
                  model: selectedModel,
                  contents,
                  config: {
                    systemInstruction,
                    temperature: 0.7
                  }
                });

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  reply: response.text || "I'm here to assist your travels!",
                  modelUsed: selectedModel
                }));
                return;
              }

              // Fallback response if no API key
              const lastUserMessage = messages?.[messages.length - 1]?.text || '';
              const fallbackReply = generateFallback(lastUserMessage, persona, destinationContext);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                reply: fallbackReply,
                modelUsed: `${model} (Simulated)`
              }));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Server error', details: err?.message }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

function generateFallback(query: string, persona: string, destination?: string): string {
  const q = query.toLowerCase();

  if (q.includes('crowd') || q.includes('avoid') || q.includes('peak') || q.includes('time')) {
    return `### 🛡️ Smart Crowd Avoidance Advice ${destination ? `for **${destination}**` : ''}

* **🌅 Best Visiting Window:** Arrive between **06:00 AM - 08:30 AM** or post-sunset after **06:00 PM**.
* **⚠️ High Congestion Hours:** Peak rush is observed from **11:00 AM - 03:30 PM** due to tourist buses and daytime pilgrimages.
* **💡 Pro Tip:** Pre-book online special entry tokens where applicable, and take the eco-shuttles to bypass main parking congestion.
* **🌿 Quiet Alternative:** If crowded, head to nearby viewpoint parks or heritage gardens within 5-10 km!`;
  }

  if (q.includes('budget') || q.includes('cost') || q.includes('currency') || q.includes('money')) {
    return `### 💰 Travel Budget & Cost Optimization

* **Average Daily Expenses (Solo):** ₹1,800 - ₹2,500 INR (~$22 - $30 USD)
* **Average Daily Expenses (Couple):** ₹3,500 - ₹5,200 INR (~$40 - $60 USD)
* **Dining Tip:** Opt for local heritage tiffin centers and authentic thalis (₹120 - ₹250 per meal) for delicious food at great value.
* **Transport:** Use shared cabs, express state transport, or ride-hailing apps rather than unmetered private autos.`;
  }

  if (q.includes('food') || q.includes('restaurant') || q.includes('eat') || q.includes('dish')) {
    return `### 🍛 Authentic Culinary Highlights

* **Must-Try Specialties:** Regional breakfast items (crispy dosas, hot idlis with ghee, filter coffee) and traditional thalis served on banana leaves.
* **Smart Timing:** Have lunch early by **12:30 PM** or dinner by **07:30 PM** to avoid the 1:30 PM and 8:45 PM restaurant rushes.
* **Hygiene & Quality:** Look for high-turnover local eateries where dishes are made fresh to order!`;
  }

  return `### 🌟 SmartTour AI Travel Concierge

I'm ready to help you plan your itinerary, escape crowds, and discover the best sights!

* **Destination Highlights:** Detailed architectural and scenic viewpoints
* **Crowd Timing:** Real-time crowd scores & off-peak visiting windows
* **Nearby Gems:** Peaceful alternative attractions to explore
* **Local Logistics:** Best transport, stays, and budget estimates

How can I help you customize your journey today?`;
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    define: {
      'process.env.GOOGLE_MAPS_PLATFORM_KEY': JSON.stringify(process.env.GOOGLE_MAPS_PLATFORM_KEY || '')
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
