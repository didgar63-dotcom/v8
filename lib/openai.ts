export async function analyzeTranscript(transcript: string){
  const key = process.env.OPENAI_API_KEY
  if(!key){
    // fallback deterministic fake analysis
    const words = transcript ? transcript.split(/\s+/).length : 0
    const score = Math.max(0.45, Math.min(0.95, 0.6 + words/10000))
    return {
      summary: transcript ? transcript.slice(0,200) : 'نمونه گزارش خودکار',
      scores: { scientific_accuracy: parseFloat((score).toFixed(2)), clarity: parseFloat((Math.min(0.95, score+0.1)).toFixed(2)) }
    }
  }
  // If OPENAI_API_KEY present, call Chat Completions
  const prompt = `You are an expert educational reviewer. Given the transcript:\n\n${transcript.slice(0,3000)}\n\nProvide a JSON object with keys: summary (short Persian summary), scientific_accuracy (0-1), clarity (0-1). Respond with only JSON.`
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 400,
      temperature: 0.2
    })
  })
  if(!res.ok){
    throw new Error('OpenAI API error: ' + res.statusText)
  }
  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content
  try{
    const parsed = JSON.parse(content)
    return parsed
  }catch(e){
    // fallback: return content wrapped
    return { summary: content?.slice(0,500) || 'No summary', scores: { scientific_accuracy: 0.5, clarity: 0.5 } }
  }
}
