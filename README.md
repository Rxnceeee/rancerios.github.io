# Rance Rios — Portfolio

React + TypeScript portfolio for **Full-Stack Developer · Exploring DevOps**, with a blue, white, black, and red design. Includes project covers, expandable image galleries, two resume variants, and a matching GitHub profile package.

Start with [setup.md](setup.md) for local development, GitHub Pages deployment, and connecting a domain purchased from Spaceship, including DNS records, domain verification, and HTTPS.

## Development

Requires Node.js 22.12+.

```sh
npm ci
npm run dev
```

```sh
npm run verify
npm run preview
```

The build type-checks the application and generates `dist/` for GitHub Pages.

## Updating content

Follow [guide.md](guide.md) for adding projects, cover images, gallery images with titles and descriptions, replacing resumes, and publishing.

- `src/data.ts`: typed project data, profile, skills, experience, and download links.
- `public/images/projects/`: project images. Supplied diagrams are explicitly conceptual, not application screenshots.
- `public/resumes/`: backend and entry-level DevOps resumes in PDF and Word formats.
- `github-profile/`: standalone README and assets to copy into `Rxnceeee/Rxnceeee`.
- `scripts/`: reproducible source for the resume documents and SVG artwork.

Linux and Apache Airflow are listed as basic familiarity. Account-workflow and observability work is described as contributions under FMC experience, without inventing project names. The original supplied resume is preserved under `resume/`.

## GitHub Pages

In **Settings → Pages → Build and deployment**, choose **GitHub Actions**. The existing workflow builds and deploys pushes to `main` or `master`, or can be run manually. Root-relative assets target the user site `rxnceeee.github.io`.

Contact uses email and telephone links. No backend or message-delivery service is needed. Internal company projects have no public source links. Local implementation does not publish changes automatically.

`npm run verify` checks project IDs, image paths and captions, resume file signatures, GitHub README assets, and project anchors before building.

The previous Railway demo hostname did not resolve during verification, so the portfolio omits its live-demo link. Add a working `demoUrl` in `src/data.ts` when available.
