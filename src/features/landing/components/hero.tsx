export function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="mb-4 rounded-full border px-4 py-1 text-sm font-medium">
          LUMEN Business
        </span>

        <h1 className="text-5xl font-bold tracking-tight">
          Organize sua empresa.
        </h1>

        <h2 className="mt-2 text-5xl font-bold tracking-tight text-muted-foreground">
          Nunca mais perca uma demanda.
        </h2>

        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Centralize processos, acompanhe solicitações e mantenha sua equipe
          alinhada em um único lugar.
        </p>
      </div>
    </section>
  );
}