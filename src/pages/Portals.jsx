import { useState } from 'react'
import { Page, Section } from '../ui'
const ann = ['Announcements', [['Term begins','11 Jan 2027'],['Sports day','19 Feb 2027'],['Science exhibition','18 Mar 2027']]]
const data = {
 parent: { title:'Parent portal', stats:[['Attendance','94%'],['Term average','78%'],['Fees due (sample)','₦45,000']], tabs:{
  'Student profile':[['Name','Sample Pupil A'],['Class','Primary 4']], 'Performance':[['Mathematics','81'],['English','76'],['Basic Science','78']],
  'Attendance':[['Days present','58'],['Days absent','4']], 'Fees':[['Tuition paid','₦120,000'],['Balance','₦45,000']], [ann[0]]:ann[1], 'Message teacher':null }},
 student: { title:'Student portal', stats:[['Subjects','8'],['Assignments due','2'],['Average','78%']], tabs:{
  'Profile':[['Name','Sample Pupil A'],['Class','Primary 4']], 'Subjects':[['Core','English, Mathematics, Science'],['Others','ICT, Arts, PE, Civics, French']],
  'Timetable':[['Monday','English, Maths, ICT'],['Tuesday','Science, Arts'],['Wednesday','Maths, PE'],['Thursday','English, Civics'],['Friday','French, Clubs']],
  'Assignments':[['Fractions worksheet','Due Friday'],['My community essay','Due Monday']], 'Results':[['Mathematics','81'],['English','76']], [ann[0]]:ann[1],
  'Resources':[['Reading practice','Read for 20 minutes and retell the story'],['Maths practice','Draw and label halves and quarters']] }},
 admin: { title:'School admin', stats:[['Total applications','48'],['Pending','17'],['Approved','26']], tabs:{
  'Overview':[['Nursery',18],['Primary 1–3',20],['Primary 4–6',10]], 'Applications':[['DEMO-001','Pending'],['DEMO-002','Approved'],['DEMO-003','Declined']],
  'Students':[['Sample Pupil A','Primary 4'],['Sample Pupil B','Nursery 2']], 'Parents':[['Sample Parent A','1 child']],
  'News':[['Reading Week','Published']], 'Events':[['Sports day','19 Feb 2027']], 'Gallery':[['Sports album','Published']],
  'Results':[['Primary 4, Term 1','Draft']], 'Enquiries':[['Sample visit request','Unread']] }}}
const editable = ['News','Events','Gallery','Results']
export default function Portal({ kind }) {
  const p = data[kind], [tab, setTab] = useState(Object.keys(p.tabs)[0]), [added, setAdded] = useState({}), [note, setNote] = useState('')
  const rows = [...(p.tabs[tab] || []), ...(added[tab] || [])]
  function save(e) {
    e.preventDefault(); const text = new FormData(e.target).get('t').trim(); if (!text) return
    if (tab==='Message teacher') setNote('Demo only: the message was not sent.')
    else setAdded({ ...added, [tab]:[...(added[tab]||[]), [text,'Draft']] })
    e.target.reset()
  }
  return <Page title={p.title} intro="Demonstration with sample data. No sign-in or real school records."><Section>
    <div className="stats">{p.stats.map(([a,b]) => <div key={a}>{a}<strong>{b}</strong></div>)}</div>
    <div className="dash"><nav aria-label="Dashboard">{Object.keys(p.tabs).map(t => <button key={t} aria-pressed={t===tab} onClick={() => { setTab(t); setNote('') }}>{t}</button>)}</nav>
    <div className="panel"><h2>{tab}</h2>
      {tab==='Overview' && <><p>Sample applications by level</p>{rows.map(([a,n]) => <div className="bar" key={a}><span>{a}: {n}</span><i style={{ width:`${n*4}%` }} /></div>)}</>}
      {tab!=='Overview' && <table><tbody>{rows.map(([a,b],i) => <tr key={i}><th>{a}</th><td>{b}</td></tr>)}</tbody></table>}
      {(tab==='Message teacher' || (kind==='admin' && editable.includes(tab))) && <form key={tab} onSubmit={save}><label>{tab==='Message teacher' ? 'Message to class teacher' : 'New draft title'}<input name="t" required /></label><button className="btn">{tab==='Message teacher' ? 'Send demo message' : 'Add draft'}</button><p role="status">{note}</p></form>}
    </div></div></Section></Page>
}
