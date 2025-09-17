import type { NextApiRequest, NextApiResponse } from 'next'
import formidable from 'formidable'
import fs from 'fs'
import path from 'path'
import { addJob } from '../../lib/jobs'

export const config = {
  api: { bodyParser: false }
}

function saveFileToTmp(file:any){
  const tmpDir = process.env.STORAGE_STRATEGY === 'local' ? path.join(process.cwd(),'uploads') : path.join('/tmp','uploads')
  if(!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true })
  const toPath = path.join(tmpDir, `${Date.now()}-${file.originalFilename || file.newFilename}`)
  const data = fs.readFileSync(file.filepath)
  fs.writeFileSync(toPath, data)
  return toPath
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const form = new formidable.IncomingForm({ keepExtensions: true })
  form.parse(req, async (err, fields, files) => {
    if(err) return res.status(500).json({ error: 'parse error', details: String(err) })
    const file = files.video as any
    const course = fields.course_name || 'unknown'
    const instructor = fields.instructor || 'unknown'
    const consent = String(fields.consent || '') === 'true'
    let storedPath = ''
    if(file){
      try{
        storedPath = saveFileToTmp(file)
      }catch(e:any){
        console.error('save error', e)
      }
    }
    const id = 'job-' + Date.now()
    const job = { job_id: id, status: 'queued', metadata: { course_name: course, instructor: instructor, consent, file: storedPath }, created_at: new Date().toISOString() }
    addJob(job)
    // NOTE: In a production deployment, you should enqueue a background worker to process the file:
    // - extract audio, run ASR (Whisper), run NLP analysis (OpenAI), persist report to DB, mark job done.
    res.status(200).json({ job_id: id, status: 'queued' })
  })
}
