export async function generateSummary(content: string): Promise<string> {
  const response = await fetch(process.env.OPENAI_API_URL!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': process.env.OPENAI_API_KEY!,
    },
    body: JSON.stringify({
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise summaries of documents.',
        },
        {
          role: 'user',
          content: `Please provide a concise summary of the following document:\n\n${content}`,
        },
      ],
      max_tokens: 500,
    }),
  });

  const data = await response.json();
  return data.choices[0]?.message?.content || 'Unable to generate summary';
}