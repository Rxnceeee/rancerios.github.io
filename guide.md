# Update your portfolio and GitHub profile

This project is a static React website. To add an image, copy it into the project and add its details to the content file. There is no upload dashboard or database.

## 1. Start the local preview

From this repository, using Node.js 22.12 or later:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Keep the command running while editing. The browser updates when you save a file.

## 2. Prepare an image

1. Choose a screenshot you can share publicly. Remove confidential company records, credentials, personal data, and private URLs.
2. Export as WebP, JPEG, or PNG. Aim for about **1600 pixels wide** and **under 500 KB** where practical. A **3:2** image works well as a cover. Screenshots keep their natural proportions inside the gallery.
3. Use a descriptive lowercase filename with hyphens, such as `batch-import.webp`. Avoid spaces. File names and extensions are case-sensitive on GitHub Pages.
4. Copy it into the relevant folder:

```text
public/
  images/
    projects/
      asset-management/
        overview.svg
        batch-import.webp
        batch-view.webp
```

The three supplied SVG covers are labeled **conceptual diagrams**, not screenshots. You can keep them alongside real screenshots or replace them.

## 3. Add or replace a cover

Open `src/data.ts`. Find your project's entry in the `projects` array by its `id`. Replace or add its `cover`:

```ts
cover: {
  src: '/images/projects/asset-management/batch-import.webp',
  alt: 'Asset import screen showing a file selection control and import results.',
  title: 'Importing asset records',
  description: 'The bulk-import feature I contributed to the asset-management system.',
},
```

**Paths begin with `/images/`, not `/public/images/`.** The cover appears on the project card. Its `alt` is used by screen readers. To display the image's title and description as visible captions, add it to `gallery` as shown next.

## 4. Add a gallery image with a title and description

Inside the same project, add an image object to `gallery`. Separate objects with commas:

```ts
gallery: [
  {
    src: '/images/projects/asset-management/batch-import.webp',
    alt: 'Asset import screen showing file selection and the import results.',
    title: 'Bulk import',
    description: 'Describe what the image shows and the part you personally implemented.',
  },
  {
    src: '/images/projects/asset-management/batch-view.webp',
    alt: 'Batch view displaying a group of imported asset records.',
    title: 'Reviewing a batch',
    description: 'Explain the workflow and your contribution without exposing internal records.',
  },
],
```

Click **Explore project** on the website. Each image appears with its title and description. Use each image path only once per gallery. For literal apostrophes, either escape them (`user\'s`) or use double-quoted strings.

## 5. Add a new project

Copy this object into the `projects` array in `src/data.ts`, then replace the example details with your actual work. Omit image properties until the files exist.

```ts
{
  id: 'my-new-project',
  title: 'My New Project',
  category: 'Personal · Web application',
  description: 'What the application does and who it helps.',
  contribution: 'The features I personally designed, implemented, or maintained.',
  details: [
    'A concrete implementation detail I can explain in an interview.',
    'Another contribution, with a verified result if available.',
  ],
  tech: ['Python', 'FastAPI', 'Docker'],
  featured: false,
  internal: false,
  // Add cover and gallery objects from the examples above when images exist.
  // Add demoUrl or sourceUrl only when a real, appropriate link is available.
},
```

- Give every project a **unique, stable, lowercase ID**. Links use `#project-my-new-project`; changing an ID breaks links to that project.
- Set `featured: true` to show the project in the main featured list. Otherwise it appears under **More from my workbench**.
- Array order controls the order within each group. Move the whole project object to reorder it.
- Set `internal: true` for company work. Only add source/demo URLs that are suitable for public access.
- To remove an image, delete its object from `gallery`. Remove `cover` to use the fallback. Keep files that other projects or the GitHub README still reference.
- A missing image displays a readable fallback while the title, description, and project controls remain usable. Fix the path rather than relying on this fallback.

## 6. Change other text, colors, or resumes

- **Profile, experience, skills, projects, resume links:** `src/data.ts`.
- **About, education, awards, section headings:** `src/App.tsx`.
- **Colors and layout:** `src/index.css`. The main palette is blue `#1D4ED8`, white `#FFFFFF`, black `#111827`, and red `#B91C1C`; pale gray `#F3F4F6` separates sections.
- **Browser title and sharing description:** `index.html`.
- **Resumes:** replace the matching PDF and DOCX files inside `public/resumes/`. Keep filenames unchanged so download links continue working. The original supplied PDF remains in `resume/`.
- **Generated resume content:** `scripts/build_resumes.py` contains the source for both Word versions. It requires `python-docx`. Regenerate DOCX files with that script, then export matching PDFs from Word or LibreOffice. Visually inspect each page after changing content; confirm text remains selectable and links work.
- **Conceptual SVG artwork:** `scripts/create_project_artwork.py` regenerates the supplied diagrams and profile banner. It overwrites those generated SVGs, so do not run it over manually customized artwork without keeping your changes.

Keep Linux and Apache Airflow at basic familiarity until your experience supports a stronger description. Keep contribution wording accurate and add measurable outcomes only when you can substantiate them.

## 7. Check before publishing

```sh
npm run verify
npm run preview
```

Open the preview URL. Check desktop and mobile widths, all project expanders, image captions, navigation, and both PDF and Word downloads. Tab through interactive controls and press Enter to open project details. Verify spelling and ensure there is no horizontal scrolling. A successful build checks TypeScript and produces `dist/`; it does not publish the site.

## 8. Publish the portfolio to GitHub Pages

For full local setup and connecting your Spaceship domain, follow [setup.md](setup.md). The steps below cover the basic GitHub Pages publishing flow.

The existing workflow in `.github/workflows/deploy.yml` builds and deploys pushes to `main` or `master`.

1. Review the files you intend to publish using `git status` and `git diff`. Include the new `public/` assets and resume files.
2. In the repository's **Settings → Pages**, select **GitHub Actions** as the build/deployment source.
3. Commit and push the reviewed website changes to the repository's configured `main` or `master` branch.
4. In **Actions**, wait for **Deploy portfolio to GitHub Pages** to finish successfully.
5. Visit `https://rxnceeee.github.io` and check images, expanded project details, and downloads.

This implementation prepares local files; it does not push or publish them automatically.

## 9. Install the GitHub profile README

The portfolio repository (`rxnceeee.github.io`) and your GitHub profile repository (`Rxnceeee`) serve different purposes.

1. Open or create the public repository **Rxnceeee/Rxnceeee**. Preserve any existing profile content you want to keep.
2. Copy **the contents** of this project's `github-profile/` folder into that repository: `README.md`, `assets/`, and optionally `bio.txt`. Do not nest them inside another `github-profile/` directory.
3. Publish the portfolio first so the new resume and project links are available.
4. Review and commit the profile files. Use the text in `bio.txt` for your GitHub profile bio if desired.
5. Check your profile in GitHub's light and dark themes. The README uses its own banner and images; GitHub controls the surrounding page styling.

To add a profile image with a title and description, copy the image to that profile repository's `assets/` directory and insert:

```md
### My project title

![Describe what is visible in the image](assets/my-project.webp)

Describe the project and your specific contribution here.

[Project details](https://rxnceeee.github.io/#project-my-new-project)
```

The website and profile README are separate files. Update both when you rename a project or replace a shared image. Relative README image paths start with `assets/` (no leading slash); website paths start with `/images/`. The profile package contains its own copies of the diagrams so it does not depend on the portfolio being online to show images.
