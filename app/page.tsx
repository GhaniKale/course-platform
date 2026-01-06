import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.18),_transparent_45%)]" />
      <div className="relative">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
              PX
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Project
              </div>
              <div className="text-lg font-semibold">Workspace</div>
            </div>
          </div>
          <Button variant="outline">View roadmap</Button>
        </header>

        <main className="mx-auto w-full max-w-6xl px-6 pb-16">
          <section className="grid gap-10 py-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-6">
              <Badge variant="secondary">Now shipping v1.0</Badge>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                  Launch a focused command center for your product work.
                </h1>
                <p className="text-base text-muted-foreground md:text-lg">
                  Keep priorities, experiments, and releases in one calm view.
                  Ship updates faster with a shared, structured rhythm.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="lg">Create a workspace</Button>
                <Button variant="outline" size="lg">
                  Read the update
                </Button>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div>
                  <div className="text-lg font-semibold text-foreground">
                    12
                  </div>
                  Active streams
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">
                    4.8x
                  </div>
                  Faster review cycles
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">
                    98%
                  </div>
                  On-time launches
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <Card className="border-primary/40">
                <CardHeader>
                  <CardTitle className="text-xl">Live launch board</CardTitle>
                  <CardDescription>
                    Visualize status, owners, and due dates at a glance.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
                    <span>Website refresh</span>
                    <Badge>Shipping</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
                    <span>Growth experiment</span>
                    <Badge variant="secondary">Review</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
                    <span>App release</span>
                    <Badge variant="outline">Planned</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Weekly focus</CardTitle>
                  <CardDescription>
                    Align the team on the three most important outcomes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Reduce onboarding time by 20%
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    Finalize Q2 research schedule
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-sky-500" />
                    Deliver release notes template
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="grid gap-6 py-10 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Signals</CardTitle>
                <CardDescription>
                  Track churn, sentiment, and adoption in one view.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Merge surveys, support tags, and product analytics into a single
                weekly summary.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Experiments</CardTitle>
                <CardDescription>
                  Run fast, documented tests without context loss.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Capture hypothesis, scope, and learnings in a simple checklist.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Releases</CardTitle>
                <CardDescription>
                  Turn shipments into a visible narrative for stakeholders.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Share release notes that stay focused on outcomes and value.
              </CardContent>
            </Card>
          </section>
        </main>

        <footer className="border-t">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <span>Workspace by the product engineering team.</span>
            <div className="flex gap-6">
              <span>Docs</span>
              <span>Status</span>
              <span>Security</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
