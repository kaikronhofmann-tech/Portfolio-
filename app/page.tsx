import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <GlassCard hover className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4 text-primary">
          Auto-Deploy Test - Working!
        </h1>
        <p className="text-foreground-muted mb-6">
          TypeScript, Tailwind CSS 4, and glassmorphism design system are configured and ready.
        </p>
        <div className="flex gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="ghost">Ghost Button</Button>
        </div>
      </GlassCard>
    </main>
  )
}
