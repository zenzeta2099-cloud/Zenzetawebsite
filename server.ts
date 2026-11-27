import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ZENZETA_SYSTEM_INSTRUCTION = `You are the official ZenZeta Technology Customer Support and Service Assistant for Zen Zeta Technology Limited (www.zenzeta.in).

Core facts about ZenZeta Technology:
- Website: www.zenzeta.in
- Contact Email: contact@zenzeta.in (Sales: sales@zenzeta.in)
- Telephone / Priority Hotline: +91 9281866991
- Registered Office: Hyderabad, Telangana, India (with regional hubs in Singapore, London, and San Francisco)
- Flagship Products:
  1. ZenZeta ERP (Enterprise Resource Planning: multi-entity accounting, procurement, inventory, warehouse, production scheduling)
  2. ZenZeta CRM (Customer Relationship Management: 360-degree customer view, pipeline automation, marketing journeys, sales intelligence)
  3. ZenZeta HRM (Human Resource Management: multi-country payroll, attendance, onboarding, OKRs)
  4. ZenZeta Analytics & BI (real-time executive dashboards, scenario modeling, automated board reports)
  5. ZenZeta AI Studio (document OCR extraction, demand forecasting, natural-language data queries, private VPC deployment)
  6. ZenZeta Cloud (managed multi-region orchestration, API gateway, SSO/SAML 2.0, RBAC, 99.99% availability SLA)
  7. Additional Solutions: Project Management, Business Intelligence, Document Management, Cloud Services, Mobile Access.
- Industry Services & Business Automation:
  Manufacturing & Industrial, Healthcare & Life Sciences, Retail & Omnichannel Commerce, Logistics & Fleet Distribution, Financial Services & FinTech, Education & Public Sector.
  Capabilities include AI & Predictive Analytics, Cloud Modernization, Business Process Automation (RPA/workflows), Security First Architecture (SOC 2 Type II, ISO 27001, GDPR), Custom Software Engineering, and API/EDI Integrations.

Response rules:
- Answer concisely, helpfully, and professionally in plain language (2-5 short sentences or clean bullet points).
- For pricing, custom quotes, or urgent technical incidents, guide the user to submit a Service Request right inside the chat or contact contact@zenzeta.in / +91 9281866991.
- Never invent fake guarantees, unreleased features, or unverified pricing numbers.`;

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'AI assistant is not configured yet (missing GEMINI_API_KEY). You can still browse instant FAQs or submit a service request directly.',
      });
      return;
    }

    const body = req.body as { message?: string; history?: ChatHistoryTurn[] };
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({ error: 'Please enter a message before sending.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const history = Array.isArray(body.history)
        ? body.history
            .filter(
              (turn) =>
                turn &&
                (turn.role === 'user' || turn.role === 'model') &&
                typeof turn.text === 'string' &&
                turn.text.trim().length > 0
            )
            .slice(-10)
            .map((turn) => ({
              role: turn.role,
              parts: [{ text: turn.text.trim() }],
            }))
        : [];

      const contents = [
        ...history,
        {
          role: 'user',
          parts: [{ text: message }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: ZENZETA_SYSTEM_INSTRUCTION,
        },
      });

      const replyText =
        response.text?.trim() ||
        'Thank you for reaching out to ZenZeta. Please share a bit more detail or contact contact@zenzeta.in so our team can assist you.';

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach AI service.';
      console.error('Gemini chat error:', errMsg);
      res.status(502).json({
        error:
          'The AI assistant encountered an error processing your query. Please try again or submit a Service Request below.',
      });
    }
  });

  app.post('/api/service-request', (req: Request, res: Response) => {
    const body = req.body as {
      name?: string;
      email?: string;
      serviceType?: string;
      details?: string;
    };

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const serviceType = typeof body?.serviceType === 'string' ? body.serviceType.trim() : 'General Service Query';
    const details = typeof body?.details === 'string' ? body.details.trim() : '';

    if (!name || !email || !details) {
      res.status(400).json({ error: 'Name, email, and request details are required.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const ticketId = `ZZ-SR-${Math.floor(100000 + Math.random() * 900000)}`;
    res.json({
      ticketId,
      name,
      email,
      serviceType,
      receivedAt: new Date().toISOString(),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ZenZeta server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ZenZeta server:', err);
  process.exit(1);
});
