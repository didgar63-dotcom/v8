import type { NextApiRequest, NextApiResponse } from 'next'
import { loadJobs } from '../../lib/jobs'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'GET'){
    const jobs = loadJobs()
    return res.status(200).json({ jobs })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
