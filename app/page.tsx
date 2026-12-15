'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { cases, email, experience, projects } from '@/lib/content'

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const names = ['STHO Global', 'Pulse Partners', 'alert_forensics']
const letters = ['S', 'P', 'A']

function ProjectArt({ index }: { index: number }) {
  return <div className={`project-art art-${index + 1}`} aria-hidden="true"><div className="art-grid" /><span className="art-shape shape-a" /><span className="art-shape shape-b" /><span className="art-shape shape-c" /><span className="art-letter">{letters[index]}</span></div>
}

export default function Home() {
  const workRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const tickerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('.desktop-scene'))
    const mobileScenes = Array.from(document.querySelectorAll<HTMLElement>('.mobile-project'))
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target) } })
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' })
    reveals.forEach(el => observer.observe(el))
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const viewport = window.innerHeight
      const max = Math.max(1, document.documentElement.scrollHeight - viewport)
      progressRef.current?.style.setProperty('--page-progress', String(y / max))
      if (!reduced.matches) {
        const h = clamp(y / Math.max(1, viewport))
        heroRef.current?.style.setProperty('--hero-progress', String(h))
        tickerRef.current?.style.setProperty('--ticker-shift', `${-y * 0.13}px`)
      }
      const work = workRef.current
      if (work) {
        const rect = work.getBoundingClientRect()
        const travel = Math.max(1, rect.height - viewport)
        const p = clamp(-rect.top / travel)
        const entry = clamp((viewport * 0.85 - rect.top) / (viewport * 0.85))
        stageRef.current?.style.setProperty('--work-progress', String(Math.max(p, entry * 0.065)))
        const selected = Math.min(2, Math.floor(p * 3))
        setActive(current => current === selected ? current : selected)
        scenes.forEach((scene, i) => {
          const local = i === 0 ? Math.max(clamp(p * 3), entry * 0.2) : clamp(p * 3 - i)
          const start = i === 0 ? 1 : clamp((p - (i / 3 - 0.055)) / 0.11)
          const end = i === 2 ? 1 : 1 - clamp((p - ((i + 1) / 3 - 0.055)) / 0.11)
          scene.style.setProperty('--phase', String(local))
          scene.style.setProperty('--scene-opacity', String(Math.min(start, end)))
        })
      }
      mobileScenes.forEach(scene => {
        const rect = scene.getBoundingClientRect()
        const phase = clamp((viewport - rect.top) / (viewport + rect.height))
        scene.style.setProperty('--phase', String(phase))
      })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduced.addEventListener('change', queue)
    update()
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); reduced.removeEventListener('change', queue); observer.disconnect(); if (raf) cancelAnimationFrame(raf) }
  }, [])

  const goToProject = (index: number) => {
    const work = workRef.current
    if (!work) return
    const travel = Math.max(1, work.offsetHeight - window.innerHeight)
    const top = window.scrollY + work.getBoundingClientRect().top + travel * ((index + 0.16) / 3)
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <div className="page-progress" ref={progressRef} aria-hidden="true" />
    <div className="site-shell">
      <aside className="rail" aria-hidden="true"><div className="rail-inner"><span className="rail-monogram">ND</span><span className="rail-caption">Produit · IA · Infrastructure</span></div></aside>
      <div className="site-main">
        <header className="site-header"><a className="header-name" href="#haut">PORTFOLIO <span>✣</span> PARIS</a><nav aria-label="Navigation principale"><a href="#realisations">PROJETS</a><a href="#parcours">PARCOURS</a><a href="#a-propos">À PROPOS</a><a href="#contact">CONTACT</a></nav></header>
        <main id="contenu">
          <section className="hero" id="haut" ref={heroRef} aria-labelledby="hero-title">
            <div className="hero-orbit" aria-hidden="true" />
            <div className="hero-head"><p className="eyebrow">INGÉNIEUR LOGICIEL IA / PORTFOLIO</p><h1 id="hero-title"><span>NICOLAE</span><span className="outline">DOGO</span><span className="hero-last">TARU.</span></h1></div>
            <div className="hero-foot"><div className="hero-intro"><p>Moins de temps perdu.<br /><strong>Des choix plus clairs.</strong></p><p>Je pars de ce qui ralentit une équipe : une tâche qui se répète, des informations dispersées, une décision difficile à prendre. Puis je construis l’outil qui aide à avancer, jusqu’à sa mise en production.</p></div><a className="scroll-cue" href="#realisations">DÉFILER POUR DÉCOUVRIR <span aria-hidden="true">↓</span></a></div>
          </section>
          <div className="ticker" ref={tickerRef} aria-hidden="true"><div className="ticker-track">PRODUIT <b>✣</b> IA APPLIQUÉE <b>✣</b> INFRASTRUCTURE <b>✣</b> PRODUIT <b>✣</b> IA APPLIQUÉE</div></div>
          <section className="work-section" id="realisations" aria-labelledby="work-title"><div className="section-intro"><div className="reveal"><p className="section-label">01 / RÉALISATIONS</p><h2 id="work-title">Du travail réel.<br /><span className="outline">Des outils concrets.</span></h2></div><p className="section-summary reveal">De la programmation des lieux aux assistants d’équipe, puis à la fiabilité des agents : voici trois problèmes sur lesquels j’ai travaillé.</p></div>
            <div className="work-scroll" ref={workRef}><div className="work-stage" ref={stageRef}><div className="work-frame"><div className="project-card" aria-hidden="true">{cases.map((item, index) => <div className="desktop-scene" key={item.number}><ProjectArt index={index} /><span className="card-label">{item.kind}</span></div>)}<div className="card-progress"><span /></div></div><div className="project-meta" key={active}><div><span className="project-number">{cases[active].number} / 03</span><h3>{cases[active].title}</h3></div><div className="project-description"><p className="project-kind">{cases[active].kind}</p><p>{cases[active].text}</p><p className="project-detail">{cases[active].detail}</p>{'href' in cases[active] && <div className="project-links"><a href={cases[active].href} target="_blank" rel="noreferrer">Voir le projet ↗</a><a href={cases[active].source} target="_blank" rel="noreferrer">Voir le code source ↗</a></div>}</div></div><div className="project-controls" aria-label="Choisir un projet">{cases.map((item, index) => <button key={item.number} type="button" onClick={() => goToProject(index)} aria-label={`Afficher ${names[index]}`} aria-current={active === index ? 'true' : undefined}><span className="control-fill" style={{ width: active > index ? '100%' : active < index ? '0%' : undefined }} /></button>)}<span className="scroll-hint" aria-hidden="true">↑ DÉFILER ↓</span></div></div></div></div>
            <div className="mobile-projects">{cases.map((item, index) => <article className="mobile-project" key={item.number}><div className="mobile-art"><ProjectArt index={index} /><span className="card-label">{item.kind}</span></div><span className="project-number">{item.number} / 03</span><h3>{item.title}</h3><p className="project-kind">{item.kind}</p><p>{item.text}</p><p className="project-detail">{item.detail}</p>{'href' in item && <div className="project-links"><a href={item.href} target="_blank" rel="noreferrer">Voir le projet ↗</a><a href={item.source} target="_blank" rel="noreferrer">Voir le code source ↗</a></div>}</article>)}</div>
          </section>
          <section className="statement-section" aria-labelledby="statement-title"><div className="statement-ring" aria-hidden="true" /><div className="section-pad reveal"><p className="section-label">CE QUI RELIE CES PROJETS</p><h2 id="statement-title">Je construis le logiciel,<br />et je le fais <em>tenir.</em></h2><p>Un système d’IA doit trouver sa place dans un produit ou dans le travail d’une équipe. Je m’occupe aussi de ce qu’on voit moins : les données, les tests, les coûts et l’infrastructure qui le font tourner.</p></div></section>
          <section className="more-section section-pad" aria-labelledby="more-title"><div className="reveal"><p className="section-label">À EXPLORER</p><h2 id="more-title">D’autres terrains<br /><em>de jeu.</em></h2></div><div className="more-list">{projects.map((project, index) => <a className="more-row reveal" key={project.name} href={project.href} target="_blank" rel="noreferrer"><span>0{index + 1}</span><div><h3>{project.name}</h3><p>{project.summary}</p></div><span className="more-arrow" aria-hidden="true">↗</span><span className="sr-only">{project.label}</span></a>)}</div></section>
          <section className="experience-section section-pad" id="parcours" aria-labelledby="experience-title"><div className="reveal"><p className="section-label">02 / PARCOURS</p><h2 id="experience-title">Des produits<br /><em>à faire vivre.</em></h2><p className="section-summary">J’ai travaillé sur des produits web, des outils internes et les systèmes qui les portent, du développement à l’exploitation.</p></div><div className="experience-list">{experience.map(item => <article className="experience-row reveal" key={`${item.company}-${item.period}`}><span className="experience-period">{item.period}</span><div><h3>{item.role}</h3><p className="experience-company">{item.company}</p><p>{item.description}</p></div></article>)}</div></section>
          <section className="about-section section-pad" id="a-propos" aria-labelledby="about-title"><div className="about-graphic reveal"><Image className="about-portrait" src="/portrait-nicolae.png" alt="Portrait de Nicolae Dogotaru" width={1254} height={1254} sizes="(max-width: 700px) calc(100vw - 76px), (max-width: 1000px) 500px, 620px" /></div><div className="reveal"><p className="section-label">03 / À PROPOS</p><h2 id="about-title">J’aime les idées<br />qui deviennent <em>utiles.</em></h2><p>Je suis ingénieur logiciel basé près de Paris. Mon parcours m’a amené à travailler aussi bien sur l’application que sur l’IA et l’infrastructure. Cette vue d’ensemble m’aide à faire passer une idée du premier essai à un outil qu’on peut utiliser.</p><p>Je suis ouvert à un poste d’ingénieur logiciel IA ou à des missions freelance, en France ou à distance.</p><div className="skill-line"><span>Développement logiciel</span><span>IA appliquée</span><span>Infrastructure</span></div></div></section>
          <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title"><div className="reveal"><p className="section-label">04 / CONTACT</p><h2 id="contact-title">Un produit à faire évoluer ?<br /><span>Un outil à créer ?</span></h2><p>Parlons du besoin, de ce qui existe déjà et de ce qu’il faudrait construire.</p><a className="contact-email" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a></div><div className="contact-foot"><span>© {new Date().getFullYear()} · PORTFOLIO</span><div><a href="https://www.linkedin.com/in/nicolaedogotaru/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/ndogota" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="#haut">RETOUR EN HAUT ↑</a></div></div></section>
        </main>
      </div>
    </div>
  </>
}
