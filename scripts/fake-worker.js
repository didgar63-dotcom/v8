#!/usr/bin/env node
// Simple fake worker to process queued jobs in data/jobs.json for local testing.
const fs = require('fs');
const path = require('path');
const jobsFile = path.join(process.cwd(), 'data', 'jobs.json');
function load(){ return JSON.parse(fs.readFileSync(jobsFile,'utf8')||'[]') }
function save(j){ fs.writeFileSync(jobsFile, JSON.stringify(j,null,2),'utf8') }
async function run(){
  const jobs = load();
  for(let job of jobs){
    if(job.status === 'queued'){
      console.log('Processing', job.job_id);
      job.status = 'processing';
      save(jobs);
      await new Promise(r=>setTimeout(r, 1200));
      job.status = 'done';
      job.report = { summary: 'گزارش تولید شده (فیک) برای ' + (job.metadata?.course_name || ''), scores: { scientific_accuracy: 0.75, clarity: 0.82 } }
      save(jobs);
      console.log('Done', job.job_id);
    }
  }
}
run();
