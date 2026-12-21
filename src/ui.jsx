import { useState } from 'react'
import { Link } from 'react-router-dom'
export function Pic({ src, alt }) {
  const [bad, setBad] = useState(false)
  return bad ? <div className="ph" role="img" aria-label={alt}>{alt}</div> : <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />
}
export const Page = ({ title, intro, children }) => <><header className="head"><div className="wrap"><h1>{title}</h1><p>{intro}</p></div></header>{children}</>
export const Section = ({ title, tone='', children }) => <section className={tone}><div className="wrap">{title && <h2>{title}</h2>}{children}</div></section>
export const List = ({ items }) => <div className="grid">{items.map(([h,p]) => <article className="item" key={h}><h3>{h}</h3><p>{p}</p></article>)}</div>
export const Split = ({ src, alt, children }) => <div className="split"><Pic src={src} alt={alt} /><div>{children}</div></div>
export const NewsCards = ({ items }) => <div className="grid">{items.map(n => <article className="card" key={n.id}><Pic src={n.src} alt={n.title} /><small>{n.date}, {n.cat}</small><h3>{n.title}</h3><Link to={`/news/${n.id}`}>Read more</Link></article>)}</div>
