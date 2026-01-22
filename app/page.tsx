import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Hero Section Placeholder */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Developer Portfolio
        </h1>
        <p className="text-xl md:text-2xl text-[var(--foreground-muted)] mb-8 max-w-2xl">
          Hardware + Software + AI Integration
        </p>
        <div className="flex gap-4">
          <Button variant="primary">View Projects</Button>
          <Button variant="secondary">Contact Me</Button>
        </div>
      </section>

      {/* Design System Demo */}
      <section id="about" className="py-16">
        <h2 className="text-3xl font-bold mb-8">Glassmorphism Design System</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard hover>
            <h3 className="text-xl font-semibold mb-2 text-[var(--primary)]">Performance First</h3>
            <p className="text-[var(--foreground-muted)]">
              Optimized glassmorphism with 8px blur on desktop, 4px on mobile for smooth 60fps experience.
            </p>
          </GlassCard>
          <GlassCard hover>
            <h3 className="text-xl font-semibold mb-2 text-[var(--primary)]">Responsive Design</h3>
            <p className="text-[var(--foreground-muted)]">
              Mobile-first layout with breakpoints at 768px (md) and 1024px (lg) for all devices.
            </p>
          </GlassCard>
          <GlassCard hover>
            <h3 className="text-xl font-semibold mb-2 text-[var(--primary)]">Dark Mode Native</h3>
            <p className="text-[var(--foreground-muted)]">
              Apple-inspired dark palette with cyan accents and ambient gradients for visibility.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  )
}
