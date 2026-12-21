import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'
import * as d from '../data'
import { Pic, Page, Section, List, Split, NewsCards } from '../ui'
const stories = d.news.map(n => ({ ...n, src:d.img[n.pic] }))
export function Home() {
  return <>
    <div className="hero" style={{ backgroundImage:`linear-gradient(90deg,#0b1d39ee,#0b1d3955),url(${d.img.hero})` }}>
      <motion.div className="wrap" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
        <h1>Building Bright Minds. Shaping a Better Tomorrow.</h1>
        <p>At Shalom Kiddies College, we nurture curiosity, build confidence and inspire children to become responsible, creative and exceptional individuals.</p>
        <Link className="btn" to="/about">Explore Our School</Link> <Link className="btn line" to="/admissions">Begin Admission</Link>
      </motion.div></div>
    <Section title="Welcome to Shalom Kiddies College"><Split src={d.img.class} alt="Pupils learning in class"><p className="lead">Every child arrives with questions and gifts. Our work is to give both room to grow, through careful teaching, firm and kind discipline, creativity and faith.</p><p>From the school leadership, we welcome you to visit, ask questions and see learning at work.</p></Split></Section>
    <Section title="A Message from the Principal" tone="navy"><div className="split"><div className="portrait">Principal’s portrait</div><div><p className="lead">“Dear parents, a strong school is a partnership. We promise to know your child, to expect their best and to guide them patiently when they fall short. Together we can raise children who think clearly, act honestly and care for others.”</p><p>Mrs. A. Example, Principal (fictional demonstration profile)</p></div></div></Section>
    <Section title="Why choose us"><List items={d.why} /></Section>
    <Section title="Academic programmes" tone="sky"><List items={d.programmes.map(p => [p[0], `${p[1]}. ${p[2]}`])} /><Link to="/academics">See the curriculum</Link></Section>
    <Section title="School life"><div className="grid">{[0,1,7].map(i => <figure key={i}><Pic src={d.img[d.life[i][1]]} alt={d.life[i][0]} /><figcaption>{d.life[i][0]}</figcaption></figure>)}</div><p>Also music, creative arts, excursions, reading competitions and special events. <Link to="/school-life">Explore school life</Link></p></Section>
    <Section title="Latest news and events"><NewsCards items={stories} /></Section>
    <Section title="What families might say" tone="sky"><List items={[['Sample testimonial: parent','“My daughter now reads to us every evening.”'],['Sample testimonial: guardian','“The teachers communicate clearly and kindly.”']]} /></Section>
    <Section title="Give Your Child a Strong Foundation for Tomorrow." tone="navy center"><Link className="btn" to="/admissions">Make an admission enquiry</Link></Section>
  </>
}
export const About = () => <Page title="About our school" intro="A nursery and primary school centred on learning, character and faith.">
  <Section title="Our story"><Split src={d.img.teach} alt="Teacher with pupils"><p>Illustrative history, pending school confirmation: Shalom Kiddies College began with a simple aim, to give young children a peaceful place to learn well and grow in good character.</p></Split></Section>
  <Section tone="sky"><List items={[['Vision','To raise confident, godly and capable children who improve their communities.'],['Mission','To provide sound teaching, safe care and rich experiences for every child.'],['Core values','Faith, discipline, excellence, respect, creativity and service.']]} /></Section>
  <Section title="How children learn here"><List items={[['Educational philosophy','Every child can grow when expectations are high and support is close.'],['Learning methodology','Explain, demonstrate, practise together, then try independently.'],['Child development','We follow academic, social, emotional, physical and spiritual progress.'],['School environment','Orderly classrooms, reading corners, play space and supervision.']]} /></Section></Page>
export const Academics = () => <Page title="Academics" intro="Class and age details are illustrative until the school confirms them.">
  <Section title="Programmes"><List items={d.programmes.map(p => [p[0], `${p[1]}. ${p[2]}`])} /></Section>
  <Section title="Curriculum overview" tone="sky"><p>A blend of core skills, discovery, creativity and character, taught at a level suited to each class.</p><List items={d.subjects} /></Section></Page>
export function Life() {
  const [i, set] = useState(0), [name, pic, text] = d.life[i]
  return <Page title="School life" intro="Learning continues on the field, on stage and in the garden.">
    <Section><div className="tabs">{d.life.map((l,n) => <button key={l[0]} aria-pressed={n===i} onClick={() => set(n)}>{l[0]}</button>)}</div>
    <Split src={d.img[pic]} alt={name}><h2>{name}</h2><p className="lead">{text}</p><Link to="/gallery">Open the gallery</Link></Split></Section></Page>
}
export function News() {
  const [q, setQ] = useState(''), [c, setC] = useState('All')
  const shown = stories.filter(n => (c==='All' || n.cat===c) && (n.title+n.body).toLowerCase().includes(q.toLowerCase()))
  return <Page title="News and events" intro="Demonstration articles and upcoming dates."><Section>
    <div className="filters"><input aria-label="Search news" placeholder="Search news" value={q} onChange={e => setQ(e.target.value)} /><select aria-label="Category" value={c} onChange={e => setC(e.target.value)}>{['All','Academics','Sports','Events'].map(x => <option key={x}>{x}</option>)}</select></div>
    {shown.length ? <><h2>Featured: {shown[0].title}</h2><p>{shown[0].body}</p><NewsCards items={shown} /></> : <p>No articles match. Try another word or choose All.</p>}</Section></Page>
}
export function Article() {
  const n = stories.find(x => x.id === useParams().id)
  if (!n) return <NotFound />
  return <Page title={n.title} intro={`${n.date}, ${n.cat}. Sample article.`}><Section><Split src={n.src} alt={n.title}><p className="lead">{n.body}</p><Link to="/news">Back to news</Link></Split></Section></Page>
}
export function Gallery() {
  const [c, setC] = useState('All'), [i, setI] = useState(null)
  const shown = d.gallery.filter(g => c==='All' || g[0]===c)
  const move = s => setI(n => (n + s + shown.length) % shown.length)
  useEffect(() => {
    const key = e => { if (i===null) return; if (e.key==='Escape') setI(null); if (e.key==='ArrowRight') move(1); if (e.key==='ArrowLeft') move(-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  })
  return <Page title="Gallery" intro="Stock photographs standing in for the school’s own."><Section>
    <div className="tabs">{['All', ...new Set(d.gallery.map(g => g[0]))].map(x => <button key={x} aria-pressed={x===c} onClick={() => setC(x)}>{x}</button>)}</div>
    <div className="masonry">{shown.map((g,n) => <button key={g[0]+g[1]} onClick={() => setI(n)}><Pic src={d.img[g[1]]} alt={g[0]} /></button>)}</div>
    {i!==null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><Pic key={i} src={d.img[shown[i][1]]} alt={shown[i][0]} /><div><button onClick={() => move(-1)}>Previous</button><button autoFocus onClick={() => setI(null)}>Close</button><button onClick={() => move(1)}>Next</button></div></div>}
  </Section></Page>
}
export function Contact() {
  const [sent, setSent] = useState(false)
  return <Page title="Contact us" intro="We welcome questions and visits."><Section><div className="split">
    <div><p><a href="mailto:shalomoyeniran9@gmail.com">shalomoyeniran9@gmail.com</a></p><p><a className="btn" href="tel:+2348033695999"><Phone size={16}/> +234 803 369 5999</a> <a className="btn line dark" target="_blank" rel="noreferrer" href="https://wa.me/2348033695999"><MessageCircle size={16}/> WhatsApp</a></p>
    <p>Office hours (sample): Monday to Friday, 7:30am to 4:00pm.</p><div className="ph">Google Maps: school location to be confirmed</div></div>
    <form onSubmit={e => { e.preventDefault(); setSent(true); e.target.reset() }}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Message<textarea rows="5" required /></label><button className="btn">Send message</button>{sent && <p role="status">Demo only: your message was not sent. Please email or call the school.</p>}</form></div></Section>
    <Section title="Frequently asked questions" tone="sky">{[['How do I apply?','Use the Admissions page to try the demo, then contact the school to apply.'],['What are the fees?','Please contact the school for confirmed fees.'],['Can we visit?','Call or send a WhatsApp message to arrange a visit.']].map(([a,b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}</Section></Page>
}
export const Team = () => <Page title="Meet the Creative Team Behind This Experience" intro="FRAMMA is the digital agency that designed this demonstration website."><Section><List items={[['Strategy','Shaping the site around the questions parents ask.'],['Design','A visual identity that feels warm, orderly and credible.'],['Engineering','Responsive, accessible pages ready to connect to a backend.']]} /></Section></Page>
export const NotFound = () => <Page title="Page not found" intro="The address may be wrong."><Section><Link className="btn" to="/">Go to the homepage</Link></Section></Page>
