import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const JOBS_FILE = path.join(DATA_DIR, 'jobs.json')

function ensureDataDir(){
  if(!fs.existsSync(DATA_DIR)){
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if(!fs.existsSync(JOBS_FILE)){
    fs.writeFileSync(JOBS_FILE, JSON.stringify([]), 'utf-8')
  }
}

export type Job = {
  job_id: string,
  status: string,
  metadata?: any,
  report?: any,
  created_at?: string
}

export function loadJobs(): Job[] {
  try{
    ensureDataDir()
    const txt = fs.readFileSync(JOBS_FILE, 'utf-8')
    return JSON.parse(txt || '[]')
  }catch(e){
    return []
  }
}

export function saveJobs(jobs: Job[]){
  ensureDataDir()
  fs.writeFileSync(JOBS_FILE, JSON.stringify(jobs, null, 2), 'utf-8')
}

export function addJob(job: Job){
  const jobs = loadJobs()
  jobs.unshift(job)
  saveJobs(jobs)
}

export function getJob(id:string): Job | undefined {
  const jobs = loadJobs()
  return jobs.find(j=>j.job_id === id)
}
