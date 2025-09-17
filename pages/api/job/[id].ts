import type { NextApiRequest, NextApiResponse } from 'next'
import { getJob } from '../../../lib/jobs'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  if(!id) return res.status(400).json({ error: 'missing id' })
  const job = getJob(String(id))
  if(!job) return res.status(404).json({ error: 'not found' })
  return res.status(200).json(job)
}
