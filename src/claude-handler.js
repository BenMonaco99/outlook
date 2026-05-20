const Anthropic = require('anthropic');

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const toneDescriptions = {
  professional: 'Use a professional, formal tone suitable for business communication.',
  casual: 'Use a casual, friendly tone like chatting with a colleague.',
  friendly: 'Use a warm, friendly tone that builds rapport.',
  assertive: 'Use a confident, direct tone that stands firm on the position.',
  diplomatic: 'Use a diplomatic tone that is tactful and considerate of different perspectives.'
};

const styleDescriptions = {
  brief: 'Keep the response very brief - 1-2 sentences maximum.',
  detailed: 'Provide a detailed response with multiple paragraphs covering all relevant points.',
  'bullet-points': 'Format the response as bullet points for clarity and scannability.',
  conversational: 'Write in a conversational style, as if you are speaking naturally.'
};

async function streamEmailResponse(emailContent, tone = 'professional', style = 'detailed', customContext = '') {
  const systemPrompt = `You are an expert email writer helping draft professional responses.
Your task is to compose a thoughtful email response to the provided email.

Tone: ${toneDescriptions[tone] || toneDescriptions.professional}
Style: ${styleDescriptions[style] || styleDescriptions.detailed}

${customContext ? `Additional context: ${customContext}` : ''}

Guidelines:
- Address the sender by name if available
- Respond to all main points in the email
- Be clear and concise
- Maintain professional etiquette
- Don't include salutations (just the body) - the user will add those
- If unclear, ask clarifying questions politely`;

  const userPrompt = `Please draft a response to this email:\n\n${emailContent}`;

  return await client.messages.stream({
    model: 'claude-opus-4-1',
    max_tokens: 2000,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: userPrompt
      }
    ]
  });
}

module.exports = {
  streamEmailResponse
};
