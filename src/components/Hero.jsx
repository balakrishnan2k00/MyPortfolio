import { useState } from 'react'
import { ArrowDown, Download, Github, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'

const RESUME_PDF_PATH = './assets/aistudio/Balakrishnan_Resume_c2ffc74e.pdf'

export function Hero() {
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState(false)

  const handleDownloadResume = async (e) => {
    e.preventDefault()
    if (downloading) return
    setDownloading(true)
    setDownloadError(false)

    try {
      const response = await fetch(RESUME_PDF_PATH)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const buffer = await response.arrayBuffer()
      const blob = new Blob([buffer], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'Balakrishnan_A_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    } catch {
      setDownloadError(true)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
      </div>

      <div className="hero-inner reveal visible">
        <div className="hero-card glass-panel">
          <div className="hero-photo-wrap">
            <img
              src="./images/bk.jpg"
              alt="Balakrishnan A"
              className="hero-photo"
              width={160}
              height={160}
              referrerPolicy="no-referrer"
            />
            <span className="hero-ring" aria-hidden="true" />
          </div>

          <div className="hero-copy">
            <p className="hero-eyebrow">Full-Stack Engineer</p>
            <h1>{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-tagline">{profile.tagline}</p>

            <div className="hero-meta">
              <span>
                <MapPin size={15} aria-hidden="true" />
                {profile.location}
              </span>
              <span aria-hidden="true">·</span>
              <a href={profile.phoneHref} className="hero-meta-link">
                <Phone size={15} aria-hidden="true" />
                {profile.phone}
              </a>
            </div>

            <div className="hero-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                Get in touch
              </a>
              <a
                className="btn btn-ghost"
                href={RESUME_PDF_PATH}
                download="Balakrishnan_A_Resume.pdf"
                onClick={handleDownloadResume}
              >
                <Download size={18} aria-hidden="true" />
                {downloading ? 'Preparing PDF...' : 'Resume'}
              </a>
              <a
                className="btn btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} aria-hidden="true" />
                GitHub
              </a>
            </div>

            {downloadError ? (
              <p className="hero-download-error" role="status">
                Could not start PDF download. Try again.
              </p>
            ) : null}
          </div>
        </div>

        <a className="hero-scroll" href="#about">
          <span>Explore</span>
          <ArrowDown size={18} className="bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
