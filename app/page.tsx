import { cases, email, experience, projects } from '@/lib/content'

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#haut" aria-label="Nicolae Dogotaru, retour en haut">ND<span className="wordmark-dot">.</span></a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#realisations">Réalisations</a>
          <a href="#parcours">Parcours</a>
          <a href="#a-propos">À propos</a>
        </nav>
        <a className="header-contact" href="#contact">Parlons-en <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero" id="haut" aria-labelledby="hero-title">
          <div className="hero-art" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow">Nicolae Dogotaru <span className="eyebrow-line" /> Ingénieur logiciel IA</p>
            <h1 id="hero-title">Moins de temps perdu.<br /><span>Des choix plus clairs.</span></h1>
            <p className="hero-intro">Je pars de ce qui ralentit une équipe : une tâche qui se répète, des informations dispersées, une décision difficile à préparer. Puis je construis l’outil qui aide à avancer, jusqu’à sa mise en production.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#realisations">Voir ce que j’ai construit <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#contact">Me contacter <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-bottom container" aria-hidden="true"><span>Produit · IA · Infrastructure</span><span>Défiler pour découvrir ↓</span></div>
        </section>

        <section className="section work-section" id="realisations" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">01 / Réalisations</p>
              <h2 id="work-title">Du travail réel.<br /><em>Des outils concrets.</em></h2>
              <p>De la programmation des lieux aux assistants d’équipe, puis à la fiabilité des agents : voici trois problèmes sur lesquels j’ai travaillé.</p>
            </div>
            <div className="case-grid">
              {cases.map((item) => (
                <article className={`case-card case-${item.visual}`} key={item.number}>
                  <div className="case-visual" aria-hidden="true"><span className="case-visual-number">{item.number}</span><span className="shape shape-one" /><span className="shape shape-two" /></div>
                  <div className="case-body">
                    <p className="case-kind">{item.kind}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <div className="case-footer"><span>{item.detail}</span>{'href' in item && <a href={item.href} target="_blank" rel="noreferrer" aria-label={`Voir ${item.kind} dans un nouvel onglet`}>Voir le projet ↗</a>}</div>
                    {'source' in item && <a className="source-link" href={item.source} target="_blank" rel="noreferrer">Voir le code source ↗</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="statement-section" aria-labelledby="statement-title">
          <div className="statement-orbit" aria-hidden="true" />
          <div className="container statement-content">
            <p className="section-kicker">Ce qui relie ces projets</p>
            <h2 id="statement-title">Je construis le logiciel,<br />et je le fais <em>tenir.</em></h2>
            <p>Une fonction d’IA doit trouver sa place dans un produit ou dans le travail d’une équipe. Je m’occupe aussi de ce qu’on voit moins : les données, les tests, les coûts et l’infrastructure qui la font tourner.</p>
          </div>
        </section>

        <section className="section more-section" aria-labelledby="more-title">
          <div className="container more-layout">
            <div><p className="section-kicker">À explorer</p><h2 id="more-title">D’autres terrains<br /><em>de jeu.</em></h2></div>
            <div className="project-list">{projects.map((project, index) => <a className="project-row" href={project.href} key={project.name} target="_blank" rel="noreferrer"><span className="project-index">0{index + 1}</span><span><strong>{project.name}</strong><small>{project.summary}</small></span><span className="project-arrow" aria-hidden="true">↗</span></a>)}</div>
          </div>
        </section>

        <section className="section experience-section" id="parcours" aria-labelledby="experience-title">
          <div className="container experience-layout">
            <div className="experience-intro"><p className="section-kicker">02 / Parcours</p><h2 id="experience-title">Des produits<br /><em>à faire vivre.</em></h2><p>J’ai travaillé sur des produits web, des outils d’équipe et les systèmes qui les portent, du développement à l’exploitation.</p></div>
            <div className="timeline">{experience.map((item) => <article className="timeline-item" key={`${item.company}-${item.period}`}><span className="timeline-period">{item.period}</span><div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-description">{item.description}</p></div></article>)}</div>
          </div>
        </section>

        <section className="section about-section" id="a-propos" aria-labelledby="about-title">
          <div className="container about-layout"><div className="about-art" aria-hidden="true"><span className="about-arc" /><span className="about-sheet" /></div><div className="about-copy"><p className="section-kicker">03 / À propos</p><h2 id="about-title">J’aime les idées<br />qui deviennent <em>utiles.</em></h2><p>Je suis Nicolae, ingénieur logiciel basé près de Paris. Mon parcours m’a amené à travailler aussi bien sur l’application que sur l’IA et l’infrastructure. Cette vue d’ensemble m’aide à faire passer une idée du premier essai à un outil qu’on peut utiliser.</p><p>Je suis ouvert à un poste d’ingénieur logiciel IA ou à des missions freelance, en France ou à distance.</p><div className="skill-line"><span>Développement logiciel</span><span>IA appliquée</span><span>Infrastructure</span></div></div></div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="container contact-layout"><p className="section-kicker">04 / Contact</p><h2 id="contact-title">Un produit à faire évoluer ?<br /><em>Un outil à créer ?</em></h2><p>Parlons du besoin, de ce qui existe déjà et de ce qu’il faudrait construire.</p><a className="contact-email" href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a><div className="contact-links"><a href="https://www.linkedin.com/in/nicolaedogotaru/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/ndogota" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></section>
      </main>
      <footer className="site-footer container"><span>© {new Date().getFullYear()} Nicolae Dogotaru</span><a href="#haut">Retour en haut ↑</a></footer>
    </>
  )
}
