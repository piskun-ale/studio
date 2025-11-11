import { Editor } from "@/components/editor";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8 md:p-12 lg:p-24">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center">
            <h1 className="font-headline text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              TypeForge
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
              A simple text editor for a clean and focused writing experience.
            </p>
        </header>
        <Editor />
      </div>
    </main>
  );
}
