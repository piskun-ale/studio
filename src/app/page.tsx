import { Editor } from "@/components/editor";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-2 sm:p-4">
      <div className="w-full max-w-xs space-y-2">
        <header className="text-center">
            <h1 className="font-headline text-2xl font-bold tracking-tight text-foreground">
              Text Editor
            </h1>
        </header>
        <Editor />
      </div>
    </main>
  );
}
