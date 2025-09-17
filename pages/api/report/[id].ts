import type { NextApiRequest, NextApiResponse } from 'next'
import { getJob, addJob } from '../../../lib/jobs'
import { analyzeTranscript } from '../../../lib/openai'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  if(!id) return res.status(400).json({ error: 'missing id' })
  // find job
  const job = getJob(String(id))
  if(!job) return res.status(404).json({ error: 'not found' })
  if(job.report) return res.status(200).json(job.report)

  // Otherwise, we attempt to analyze transcript. For this starter, transcript may not exist.
  const transcript = job.metadata?.transcript || ''
  try{
    const report = await analyzeTranscript(transcript)
    job.report = report
    // replace job in storage
    addJob(job)
    return res.status(200).json(report)
  }catch(e:any){
    return res.status(500).json({ error: 'analysis failed', message: String(e.message || e) })
  }
}
