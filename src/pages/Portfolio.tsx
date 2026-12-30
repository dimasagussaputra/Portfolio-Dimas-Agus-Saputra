import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Code2,
  Layers,
  LoaderCircle,
  Mail,
  Minus,
  Plus,
  Send,
  Sparkles,
  Trophy,
} from 'lucide-react';
import gsap from 'gsap';
import { Github, Instagram, Linkedin } from '../components/BrandIcons';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Magnetic,
  ProjectCursor,
  reducedMotion,
  RevealLines,
  usePortfolioMotion,
} from '../components/Motion';
import Lanyard from '../components/InteractiveLanyard';
import { StaggeredChars } from '../components/IdentityBadge';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import MorphPortrait from '../components/MorphPortrait';
import Signature from '../components/Signature';
import type { Certificate, Content, Navigate, Project } from '../types';

export function ProjectCard({
  project,
  navigate,
  index = 0,
}: {
  project: Project;
  navigate: Navigate;
  index?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const tilt = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion() || event.pointerType !== 'mouse' || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      rotationY: (event.clientX - box.left - box.width / 2) / 160,
      rotationX: -(event.clientY - box.top - box.height / 2) / 180,
      transformPerspective: 1200,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };
  return (
    <a
      ref={ref}
      href={`/projects/${project.slug}`}
      className="project-card"
      data-project-cursor
      onClick={(event) => {
        event.preventDefault();
        navigate(`/projects/${project.slug}`);
      }}
      onPointerMove={tilt}
      onPointerLeave={() =>
        gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'power3.out' })
      }
      style={{ animationDelay: `${index * 65}ms` }}
    >
      <div className="project-image" data-image-reveal>
        <img
          src={project.image}
          alt={`${project.title}, ${project.category} concept`}
          loading="lazy"
          decoding="async"
          width="1400"
          height="700"
        />
        <span className="project-image-arrow">
          <ArrowUpRight size={21} />
        </span>
      </div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-title-row">
        <h3>{project.title}</h3>
        <ArrowUpRight size={24} />
      </div>
      <p>{project.summary}</p>
    </a>
  );
}

export function CertificateCard({
  certificate,
  index = 0,
  onOpen,
}: {
  certificate: Certificate;
  index?: number;
  onOpen: () => void;
}) {
  return (
    <a
      className="project-card certificate-card"
      href={certificate.image}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      style={{ animationDelay: `${index * 65}ms` }}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
          return;
        event.preventDefault();
        onOpen();
      }}
    >
      <div className="project-image">
        <img
          src={certificate.image}
          alt={certificate.name}
          loading="lazy"
          decoding="async"
          width="1400"
          height="970"
        />
        <span className="project-image-arrow">
          <ArrowUpRight size={21} />
        </span>
      </div>
      <div className="project-meta">
        <span>{certificate.category}</span>
        <span>{certificate.year}</span>
      </div>
      <div className="project-title-row">
        <h3>{certificate.name}</h3>
        <ArrowUpRight size={24} />
      </div>
      <p>{certificate.description}</p>
    </a>
  );
}

function Projects({ content, navigate }: { content: Content; navigate: Navigate }) {
  const [filter, setFilter] = useState('Projects');
  const [page, setPage] = useState(1);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const ordered = [...content.projects].sort(
    (first, second) => Number(second.featured) - Number(first.featured),
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 767 : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const showCertificates = filter === 'Certificates';
  const showAwards = filter === 'Awards';
  const showGallery = showCertificates || showAwards;
  const galleryItems = showCertificates
    ? content.certificates
    : showAwards
      ? content.awards
      : [];
  const filtered =
    filter === 'Projects' ? ordered : ordered.filter((project) => project.category === filter);
  const pageSize = isMobile ? 3 : 9;
  const activeTotal = showGallery ? galleryItems.length : filtered.length;
  const totalPages = Math.max(1, Math.ceil(activeTotal / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const certificates = showGallery
    ? galleryItems.slice(pageStart, pageStart + pageSize)
    : [];
  const visibleProjects = !showGallery
    ? filtered.slice(pageStart, pageStart + pageSize)
    : [];
  const viewer = viewerIndex === null ? null : (galleryItems[viewerIndex] ?? null);
  useEffect(() => {
    setPage(1);
  }, [filter, isMobile]);
  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [filter, page, content.projects.length]);
  const categories = [
    { name: 'Projects', label: 'Projects', icon: Layers },
    { name: 'Certificates', label: 'Certificates', icon: Award },
    { name: 'Awards', label: 'Awards', icon: Trophy },
  ];
  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">03 /</span> {content.copy.projectsEyebrow}
          </span>
          <h2>{content.pages.projectsTitle}</h2>
          <p>{content.pages.projectsDescription}</p>
        </div>
        <div className="project-filters" role="tablist" aria-label="Kategori project" data-reveal>
          {categories.map(({ name, label, icon: Icon }) => (
            <button
              key={name}
              type="button"
              role="tab"
              tabIndex={filter === name ? 0 : -1}
              id={`tab-${name.replace(/ /g, '-')}`}
              aria-controls="projects-panel"
              aria-selected={filter === name}
              className={filter === name ? 'selected' : ''}
              onClick={() => setFilter(name)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                  event.preventDefault();
                  const next =
                    (categories.findIndex((item) => item.name === filter) +
                      (event.key === 'ArrowRight' ? 1 : 2)) %
                    categories.length;
                  setFilter(categories[next].name);
                  document
                    .getElementById(`tab-${categories[next].name.replace(/ /g, '-')}`)
                    ?.focus();
                }
              }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div
          className="projects-grid"
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`tab-${filter.replace(/ /g, '-')}`}
          key={filter}
        >
          {certificates.length > 0 || filtered.length > 0 ? (
            showGallery ? (
              certificates.map((certificate, index) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  index={index}
                  onOpen={() => setViewerIndex(pageStart + index)}
                />
              ))
            ) : (
              visibleProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} navigate={navigate} />
              ))
            )
          ) : (
            <div className="empty-state">{content.copy.projectEmpty}</div>
          )}
        </div>
        {totalPages > 1 && (
          <nav className="pagination" aria-label="Halaman sertifikat">
            <button
              type="button"
              className="pagination-button"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ArrowLeft size={14} /> Sebelumnya
            </button>
            <span className="pagination-status" aria-live="polite">
              Halaman {currentPage} dari {totalPages}
            </span>
            <button
              type="button"
              className="pagination-button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              Berikutnya <ArrowRight size={14} />
            </button>
          </nav>
        )}
        <p className="projects-footnote" data-reveal>
          {content.copy.projectsFootnote}
          <a href="#contact" className="animated-link">
            {content.copy.projectsConversation} <ArrowUpRight size={14} />
          </a>
        </p>
      </div>
      {viewer && viewerIndex !== null && (
        <Modal
          title={`${showAwards ? 'Penghargaan' : 'Sertifikat'} ${viewer.name}`}
          onClose={() => setViewerIndex(null)}
          className="image-modal certificate-viewer"
        >
          <img src={viewer.image} alt={viewer.name} width="1400" height="990" />
          <div className="viewer-footer">
            <div className="viewer-meta">
              <strong>{viewer.name}</strong>
              <span>
                {viewer.category} · {viewer.year}
              </span>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

function Services({ content }: { content: Content }) {
  const [expanded, setExpanded] = useState<string | null>(content.skills[0]?.id || null);
  const icons = [Code2, Layers, Sparkles];
  return (
    <section className="services-section section" id="skills">
      <div className="container services-layout">
        <div className="services-intro">
          <span className="eyebrow" data-reveal>
            <span className="section-index">02 /</span> {content.copy.skillsEyebrow}
          </span>
          <h2>
            <RevealLines text={content.pages.skillsTitle} />
          </h2>
          <p data-reveal>{content.copy.skillsDescription}</p>
          <ArrowDownRight
            className="services-arrow"
            size={48}
            strokeWidth={1}
            aria-hidden="true"
            data-reveal
          />
        </div>
        <div className="services-list">
          {content.skills.map((skill, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                className={`service-row ${expanded === skill.id ? 'expanded' : ''}`}
                key={skill.id}
                data-reveal
              >
                <button
                  type="button"
                  className="service-heading"
                  aria-expanded={expanded === skill.id}
                  aria-controls={`skill-${skill.id}`}
                  onClick={() => {
                    setExpanded(expanded === skill.id ? null : skill.id);
                    setTimeout(() => ScrollTrigger.refresh(), 450);
                  }}
                >
                  <span className="service-number">0{index + 1}</span>
                  <Icon className="service-icon" size={22} />
                  <h3>{skill.title}</h3>
                  <span className="service-toggle">
                    {expanded === skill.id ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>
                <div
                  className="service-body"
                  id={`skill-${skill.id}`}
                  inert={expanded !== skill.id}
                >
                  <div>
                    <p>{skill.description}</p>
                    <div className="service-tools">{skill.tools.join('  /  ')}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ content }: { content: Content }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error] = useState('');
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(content.profile.email)}`;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const subject = encodeURIComponent(`Pesan dari ${values.name || 'Pengunjung Portfolio'}`);
    const body = encodeURIComponent(
      `Nama: ${values.name || ''}\nEmail: ${values.email || ''}\n\nPesan:\n${values.message || ''}`,
    );
    window.open(
      `${gmailComposeUrl}&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    );
    setStatus('success');
    form.reset();
  };
  return (
    <section className="contact-section section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow" data-reveal>
            <span className="section-index">04 /</span> {content.copy.contactEyebrow}
          </span>
          <h2>
            <RevealLines text={content.pages.contactTitle} />
          </h2>
          <p data-reveal>{content.pages.contactDescription}</p>
          <a
            className="contact-email animated-link"
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
          >
            <Mail size={18} />
            {content.profile.email}
            <ArrowUpRight size={17} />
          </a>
          <div className="contact-availability" data-reveal>
            <span className={`status-dot ${content.profile.available ? '' : 'unavailable'}`} />
            {content.profile.available ? content.copy.contactAvailable : content.copy.contactBusy}
          </div>
        </div>
        <div className="contact-form-wrap" data-reveal>
          {status === 'success' ? (
            <div className="contact-success" role="status">
              <span className="success-symbol">
                <Check size={28} />
              </span>
              <span className="eyebrow">{content.copy.contactSuccessEyebrow}</span>
              <h3>{content.copy.contactSuccessTitle}</h3>
              <p>{content.copy.contactSuccessBody}</p>
              <button type="button" className="text-button" onClick={() => setStatus('idle')}>
                {content.copy.contactAnother} <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="contact-form">
              <div className="form-intro">
                <span>{content.copy.contactFormIntro}</span>
                <ArrowDownRight size={24} />
              </div>
              <div className="form-two-col">
                <label>
                  {content.copy.contactName} <span>*</span>
                  <input
                    name="name"
                    placeholder={content.copy.contactNamePlaceholder}
                    autoComplete="name"
                    minLength={2}
                    maxLength={150}
                    required
                  />
                </label>
                <label>
                  {content.copy.contactEmail} <span>*</span>
                  <input
                    type="email"
                    name="email"
                    placeholder={content.copy.contactEmailPlaceholder}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>
              <label>
                {content.copy.contactMessage} <span>*</span>
                <textarea
                  name="message"
                  placeholder={content.copy.contactMessagePlaceholder}
                  rows={4}
                  minLength={10}
                  maxLength={5000}
                  required
                />
              </label>
              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <div className="contact-form-bottom">
                <span>{content.copy.contactPrivacy}</span>
                <Magnetic>
                  <button className="button primary" disabled={status === 'sending'} type="submit">
                    {status === 'sending'
                      ? content.copy.contactSending
                      : content.copy.contactSubmit}
                    {status === 'sending' ? (
                      <LoaderCircle size={16} className="spin" />
                    ) : (
                      <Send size={16} />
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio({
  content,
  navigate,
  entranceDelay,
}: {
  content: Content;
  navigate: Navigate;
  entranceDelay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  usePortfolioMotion(ref, entranceDelay);
  const { profile, pages } = content;
  const heroRoles = [
    ['IT', 'Development.'],
    ['IT Operations', '& Infrastructure.'],
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % heroRoles.length);
        setRoleVisible(true);
      }, 550);
    }, 3600);
    return () => clearInterval(interval);
  }, []);
  return (
    <div ref={ref} className="portfolio">
      <div className="scroll-progress" aria-hidden="true">
        <span data-scroll-progress />
      </div>
      <ProjectCursor label={content.copy.projectView} />
      <main>
        <section className="hero" id="home">
          <div className="hero-stars" aria-hidden="true" />
          <div className="hero-orbit" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-words">
              <h1>
                <span className="hero-line hero-greeting">
                  <span>
                    {pages.heroGreeting}{' '}
                    <strong>
                      {profile.firstName}
                      <span className="hero-name-dot">.</span>
                    </strong>
                  </span>
                </span>
                <span className="hero-line">
                  <span>
                    <StaggeredChars text={heroRoles[roleIndex][0]} visible={roleVisible} />
                  </span>
                </span>
                <span className="hero-line">
                  <span className="hero-last-line">
                    <StaggeredChars text={heroRoles[roleIndex][1]} visible={roleVisible} />
                  </span>
                </span>
              </h1>
              <p className="hero-copy">{profile.intro}</p>
              <div className="hero-actions">
                <Magnetic>
                  <a className="button primary" href="#projects">
                    {content.copy.heroExplore} <ArrowUpRight size={17} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    className="button secondary"
                    href="https://drive.google.com/file/d/119AEPExw2lSbaKtbiDmzRAPF3dbknD63/view?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lihat CV <ArrowRight size={16} />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
          <Lanyard profile={profile} card={content.card} />
          <div className="container hero-bottom">
            <div className="hero-socials">
              <span>{content.copy.findMe}</span>
              {profile.github && (
                <a
                  href={profile.github}
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={18} />
                </a>
              )}
              {profile.instagram && (
                <a
                  href={profile.instagram}
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={18} />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={18} />
                </a>
              )}
            </div>
            <span className="hero-location">
              TEKNIK KOMPUTER — UNIVERSITAS DIPONEGORO.
            </span>
          </div>
        </section>
        <section className="about-section section" id="about">
          <div className="container">
            <div className="section-heading centered" data-reveal>
              <span className="eyebrow">
                <span className="section-index">01 /</span> {content.copy.aboutEyebrow}
              </span>
              <h2>{pages.aboutTitle}</h2>
            </div>
            <div className="about-layout">
              <div className="about-intro">
                <span className="small-greeting" data-reveal>
                  {content.copy.aboutSmallGreeting}
                </span>
                <h3>
                  <RevealLines text={pages.aboutHeadline} />
                </h3>
                <a href="#contact" className="text-button animated-link" data-reveal>
                  {content.copy.aboutMeet} <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="about-portrait" data-image-reveal>
                <MorphPortrait
                  src="/images/portrait-tentang.webp"
                  alternate="/images/portrait-tentang-symbiote.webp"
                  alt={`${profile.name}, creative developer`}
                  signature={content.card.signatureText}
                  signatureImage={content.card.signatureImage}
                  parallax
                />
                <span className="portrait-corner tl" />
                <span className="portrait-corner br" />
              </div>
              <div className="about-description">
                <p data-reveal>{profile.about}</p>
                <p data-reveal>{profile.aboutMore}</p>
                <div className="about-signature" data-reveal>
                  <Signature
                    text={content.card.signatureText}
                    image={content.card.signatureImage}
                  />
                  <ArrowUpRight size={27} strokeWidth={1} />
                </div>
              </div>
            </div>
            <div className="about-bottom" data-reveal>
              <span>
                <span className="status-dot" />
                {content.copy.aboutLearning}
              </span>
              <a className="animated-link" href="#skills">
                {content.copy.aboutToolkit} <ChevronDown size={14} />
              </a>
            </div>
          </div>
        </section>
        <Services content={content} />
        <Projects content={content} navigate={navigate} />
        <Contact content={content} />
      </main>
      <Footer content={content} navigate={navigate} />
    </div>
  );
}
