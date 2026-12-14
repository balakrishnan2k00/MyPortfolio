import { useState } from 'react'
import { Check, Copy, ExternalLink, Github, Mail, Phone } from 'lucide-react'
import { profile } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [copied, setCopied] = useState(null)

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 2000)
    } catch {
      setCopied(null)
    }
  }

  return (
    <section className="section section-contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact"
        title="Contact"
        subtitle="Open to full-stack .NET, React, cloud, and AI engineering opportunities."
      />

      <Reveal>
        <div className="contact-card glass-panel">
          <h3 id="contact-title">Let&apos;s connect</h3>
          <p>
            Based in {profile.location}. Reach out directly by phone or email for
            full-stack .NET, React, and cloud engineering roles.
          </p>
          <div className="contact-links">
            <div className="contact-row">
              <a className="contact-row-link" href={profile.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>
              <button
                type="button"
                className={`contact-copy-btn ${copied === 'phone' ? 'contact-copy-btn--done' : ''}`}
                onClick={() => handleCopy('phone', profile.phone)}
                aria-label="Copy phone number"
              >
                {copied === 'phone' ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-row">
              <a className="contact-row-link" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <button
                type="button"
                className={`contact-copy-btn ${copied === 'email' ? 'contact-copy-btn--done' : ''}`}
                onClick={() => handleCopy('email', profile.email)}
                aria-label="Copy email address"
              >
                {copied === 'email' ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a className="contact-single-link" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />
              github.com/balakrishnan2k00
            </a>
            {profile.links ? (
              <a className="contact-single-link" href={profile.links} target="_blank" rel="noreferrer">
                <ExternalLink size={18} aria-hidden="true" />
                linktr.ee/balakrishnan2k
              </a>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
