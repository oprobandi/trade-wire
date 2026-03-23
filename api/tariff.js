// api/tariff.js — Vercel Serverless Function
// Proxies requests to Anthropic API with server-side key management

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured. Add it in Vercel → Settings → Environment Variables.' });
  }

  const { origin, product, value } = req.body;

  if (!origin || !product || !value) {
    return res.status(400).json({ error: 'Missing required fields: origin, product, value' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are a precise East African trade intelligence engine specializing in Kenya imports/exports.
Return ONLY valid JSON — no markdown, no backticks, no preamble.
Use real 2024-2025 Kenya Revenue Authority tariff rates, EAC Common External Tariff (CET), COMESA preferential rates, and AfCFTA Phase II schedules.
Always include Kenya-specific levies: Railway Development Levy (1.5%), Import Declaration Fee (2.25%), VAT (16%).
For EAC-origin goods duty is 0%. For COMESA apply preferential rates. For AfCFTA check category A/B schedules.`,
        messages: [{
          role: 'user',
          content: `Calculate full Kenya import/export cost breakdown for:
Product: "${product}"
Origin/Destination: ${origin}
Invoice/CIF Value: USD ${Number(value).toLocaleString()}

Return EXACTLY this JSON structure:
{
  "importDuty": "X%",
  "vat": "16%",
  "excise": "X% or N/A",
  "rdl": "1.5%",
  "idf": "2.25%",
  "totalTaxBurden": "X%",
  "dutyAmount": "$X,XXX",
  "vatAmount": "$X,XXX",
  "rdlAmount": "$X,XXX",
  "idfAmount": "$X,XXX",
  "totalPayable": "$X,XXX",
  "totalLanded": "$X,XXX",
  "tradeRegime": "EAC CET / COMESA / AfCFTA Phase II / MFN",
  "preferentialRate": "X% — [treaty name]",
  "hsCodeHint": "XXXX.XX — [description]",
  "requiredDocs": ["IDF", "Bill of Lading", "...up to 6 docs"],
  "clearanceTime": "X-Y business days",
  "portEntry": "Mombasa Port / JKIA / SGR ICD",
  "routes": [
    {"mode": "Sea — Mombasa Port", "days": "X-Y", "costIndex": "$$ or $$$ or $$$$", "status": "Active"},
    {"mode": "SGR — Mombasa–Nairobi ICD", "days": "1-2", "costIndex": "$$", "status": "Active"},
    {"mode": "Air — JKIA Cargo", "days": "2-4", "costIndex": "$$$$", "status": "Express"}
  ],
  "keyAlert": "One specific 2024-2025 KRA/EAC regulatory note relevant to this product",
  "savingsTip": "One specific actionable cost reduction strategy",
  "agoa": true or false,
  "agoaNote": "Brief AGOA relevance note if applicable, else null"
}`
        }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Anthropic API error: ${errText}` });
    }

    const data = await response.json();
    const raw = data.content[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);

    return res.status(200).json(parsed);
  } catch (err) {
    console.error('Tariff API error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
