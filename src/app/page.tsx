import { Editor } from "@/components/editor";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-2 sm:p-4">
      <div className="w-full max-w-md space-y-4">
        <header className="text-center">
            <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              TypeForge
            </h1>
            <p className="mt-2 max-w-md mx-auto text-base sm:text-lg text-muted-foreground">
              A simple text editor for a clean and focused writing experience.
            </p>
        </header>
        <Editor />
      </div>
    </main>
  );
}
