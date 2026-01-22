import Link from 'next/link'

const socialLinks = [
  { label: 'GitHub', href: '#', icon: 'github' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:hello@example.com', icon: 'email' },
]

export function Footer() {
  return (
    <footer className="glass mt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-6">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[var(--foreground-muted)] transition-colors duration-300 hover:text-[var(--primary)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-[var(--foreground-muted)]">
            © {new Date().getFullYear()} Built with Next.js 15 & Vercel
          </p>
        </div>
      </div>
    </footer>
  )
}
