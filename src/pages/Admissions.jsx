import { useState } from 'react'
import { Page, Section } from '../ui'
// [label, type, optional]
const steps = [
 ['Student', [['Full name'],['Date of birth','date'],['Gender',['Female','Male']],['Nationality'],['Student address','area'],['Class applying for',['Nursery 1','Nursery 2','Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6']]]],
 ['Parent or guardian', [['Father’s name','text',1],['Mother’s name','text',1],['Guardian’s name','text',1],['Phone number','tel'],['Email address','email'],['Parent address','area'],['Occupation']]],
 ['Previous education', [['Previous school','text',1],['Last class attended','text',1],['Previous academic records','area',1],['Reason for transfer','area',1]]],
 ['Health', [['Known allergies','area',1],['Medical conditions','area',1],['Emergency contact name'],['Emergency contact phone','tel'],['Special learning requirements','area',1]]],
 ['Documents', [['Birth certificate','file'],['Passport photograph','file'],['Previous school report','file',1],['Other documents','file',1]]]]
export default function Admissions() {
  const [step, setStep] = useState(0), [v, setV] = useState({}), [err, setErr] = useState({}), [ref, setRef] = useState('')
  const review = step === steps.length
  const put = (k, x) => { setV(o => ({ ...o, [k]:x })); setErr(o => ({ ...o, [k]:'' })) }
  function check() {
    const e = {}
    steps[step][1].forEach(([k,t,opt]) => {
      const x = (v[k] || '').trim()
      if (!x && !opt) e[k] = t==='file' ? 'Choose a file.' : 'Fill in this field.'
      else if (x && t==='email' && !/^\S+@\S+\.\S+$/.test(x)) e[k] = 'Enter an email like name@example.com.'
      else if (x && t==='tel' && !/^\+?[\d\s-]{7,16}$/.test(x)) e[k] = 'Enter a valid phone number.'
      else if (k==='Date of birth' && new Date(x) > new Date()) e[k] = 'Date of birth cannot be in the future.'
    })
    if (step===1 && !['Father’s name','Mother’s name','Guardian’s name'].some(k => v[k]?.trim())) e['Father’s name'] = 'Give at least one parent or guardian name.'
    setErr(e); return !Object.keys(e).length
  }
  function file(k, f, input) {
    const photo = k==='Passport photograph'
    if (!f) return put(k, '')
    if (f.size > 2e6 || !(photo ? /^image\/(jpeg|png)$/ : /^(image\/(jpeg|png)|application\/pdf)$/).test(f.type)) {
      input.value = ''; put(k, ''); return setErr(o => ({ ...o, [k]:`Use ${photo?'JPG or PNG':'PDF, JPG or PNG'} under 2 MB.` }))
    }
    put(k, f.name)
  }
  function next(e) {
    e.preventDefault()
    if (review) return setRef(`SKC-DEMO-${Date.now().toString().slice(-6)}`)
    if (check()) { setStep(step+1); scrollTo(0,0) }
  }
  const field = ([k,t='text',opt]) => {
    const p = { id:k, value:v[k]||'', onChange:e => put(k, e.target.value), 'aria-invalid':!!err[k] }
    return <label key={k}>{k}{opt ? ' (optional)' : ''}
      {Array.isArray(t) ? <select {...p}><option value="">Select</option>{t.map(o => <option key={o}>{o}</option>)}</select>
      : t==='area' ? <textarea {...p} />
      : t==='file' ? <><input type="file" accept={k==='Passport photograph'?'.jpg,.jpeg,.png':'.pdf,.jpg,.jpeg,.png'} onChange={e => file(k, e.target.files[0], e.target)} />{v[k] && <small>Selected: {v[k]}</small>}</>
      : <input {...p} type={t} />}
      {err[k] && <span className="error" role="alert">{err[k]}</span>}</label>
  }
  return <Page title="Admission application" intro="Demonstration: nothing is sent to the school until a backend is configured. Please use made-up details."><Section>
    {ref ? <div className="panel" role="status"><h2>Demo application completed</h2><p>Reference: <strong>{ref}</strong></p><p>The school has not received it. To apply, call +234 803 369 5999.</p></div> :
    <form className="panel" noValidate onSubmit={next}>
      <progress max="6" value={step+1} aria-label="Application progress" />
      <h2>Step {step+1} of 6: {review ? 'Review and submit' : steps[step][0]}</h2>
      {review ? steps.map(([h,f],i) => <div key={h}><h3>{h} <button type="button" onClick={() => setStep(i)}>Edit</button></h3><dl>{f.map(([k]) => <div key={k}><dt>{k}</dt><dd>{v[k] || 'Not provided'}</dd></div>)}</dl></div>) : steps[step][1].map(field)}
      {step>0 && <button type="button" className="btn line dark" onClick={() => { setErr({}); setStep(step-1) }}>Back</button>} <button className="btn">{review ? 'Submit demo application' : 'Continue'}</button>
    </form>}
  </Section></Page>
}
