import { Icons } from "../components/ui/iconsLibrary";

export const About = () => {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl items-center px-4 py-10">
      <section className="w-full rounded-[var(--container-border-radius)] border border-[var(--card-border)] bg-[var(--card-bg)] p-8 shadow-[var(--shadow-soft)]">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--container-bg)] text-[var(--icon-color)]">
            <Icons.HeartHandshake size={34} />
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-[var(--text-main-color)]">
              About us
            </h1>

            <p className="mx-auto max-w-2xl leading-8 text-[var(--text-main-color)]">
              Our interpretation of Tech for Good is technology that helps
              people feel better in their everyday lives. We created a
              well-being app that helps the user log their daily life, track
              their well-being and discover patterns linked to stress and
              health. Through a guided daily check-in, the user receives
              recommendations and concrete suggestions to reduce stress and
              improve their well-being. The app works as a simplified logbook
              that creates self-insight and encourages healthier habits.
            </p>
          </div>

          <span className="text-sm font-medium text-[var(--text-muted-color)]">
            14 Oliver · Chas Challenge 2026 · Tech for Good
          </span>
        </div>
      </section>
    </main>
  );
};
