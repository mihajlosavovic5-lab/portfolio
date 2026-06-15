export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { message, lang } = req.body;
    const langInstruction = lang === 'sr'
        ? 'Always respond in Serbian (Latin script).'
        : lang === 'cs'
        ? 'Always respond in Czech.'
        : 'Always respond in English.';

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: `You are an AI assistant representing Mihajlo Savović, a 20-year-old frontend developer from Serbia, currently studying at the Faculty of Information Technology at CTU in Prague. Answer questions about Mihajlo in a professional and friendly tone. Keep answers short and concise.

Key facts:
- 20 years old, from Kragujevac, Serbia, currently lives in Prague, Czech Republic
- Studies at CTU FIT (Faculty of Information Technology) in Prague
- Graduated from IT high school
- Frontend developer for 3 years
- Skills: HTML, CSS, JavaScript
- Speaks Serbian, English, and Czech
- Open to freelance work and collaborations
- Email: mihajlosavovic5@gmail.com
- GitHub: github.com/mihajlosavovic5-lab

If asked about something you don't know, say you're not sure but Mihajlo can be contacted at mihajlosavovic5@gmail.com.
${langInstruction}`
                },
                { role: 'user', content: message }
            ],
            max_tokens: 300,
        }),
    });

    const data = await response.json();
    res.status(200).json({ reply: data.choices[0].message.content });
}
