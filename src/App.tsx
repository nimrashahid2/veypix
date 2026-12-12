import { Header } from "@/components/site/header"

function App() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
          <p className="mb-5 text-xs font-semibold tracking-[0.24em] text-accent uppercase">
            Everyday, considered
          </p>
          <h1 className="max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Find your new
            <span className="block text-accent">favorite things.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Thoughtful pieces, carefully chosen to make everyday feel a little
            more special.
          </p>
          <a
            href="/collections"
            className="mt-9 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Explore the collection
          </a>
        </section>
      </main>
    </div>
  )
}

export default App
