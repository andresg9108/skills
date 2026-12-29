# Frontend rules

- Put file-based Astro routes under `src/pages/` and shared UI under `src/components/`. Keep `/` usable without an API or session.
- Prefer Astro for page layout and static HTML. Use React and TypeScript for isolated stateful UI; hydrate only components that need browser interaction.
- Use semantic HTML, keyboard-operable controls, and accessible labels. Keep the example's visible labels in Spanish.
- Source edits under `src/` reload in Docker. Rebuild with `./run.sh first` after changing dependencies or Astro configuration. Commit `package-lock.json` with dependency changes.
