# Run locally and publish with your Spaceship domain

This guide uses **GitHub Pages to host the portfolio** and **Spaceship to manage your domain's DNS**. Your computer is only needed for editing and local previews; the published site stays online when your computer is off.

The project is a static React/Vite application. It needs no application server, database, Docker container, or environment secrets to run. Contact buttons open email or telephone links.

**Replace `example.com` everywhere below with the domain you purchased.** It is a placeholder, not your configured domain. This guide selects the root domain (`https://example.com`) as the main address and also connects `www.example.com`.

## 1. Requirements

- Node.js **22.12 or later in the Node 22 series**, with npm. The existing deployment workflow uses Node 22.
- Git and access to `Rxnceeee/rxnceeee.github.io` on GitHub.
- Your Spaceship account and the purchased domain.
- A GitHub plan/repository combination that supports Pages. A public repository works with GitHub Free. [GitHub Pages availability](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Check your local tools:

```sh
node --version
npm --version
git --version
```

## 2. Run on your computer

For your existing checkout:

```sh
cd /home/kai/Desktop/FMC-AAT/rxnceeee.github.io
npm ci
npm run dev
```

Open the **Local** URL printed in the terminal, normally `http://localhost:5173`. If that port is busy, Vite may print a different one. Save an edit to see it update in the browser. Stop the server with **Ctrl+C**.

On another computer, first clone the repository into a folder of your choice:

```sh
git clone https://github.com/Rxnceeee/rxnceeee.github.io.git
cd rxnceeee.github.io
npm ci
npm run dev
```

If you change dependencies, commit both `package.json` and `package-lock.json`. Use `npm ci` again when you need to reinstall exactly what the lockfile specifies.

### Preview the production build

```sh
npm run verify
npm run preview
```

Open the printed preview URL, normally `http://localhost:4173`.

`verify` checks project content and local assets, runs TypeScript checks, and builds `dist/`. `preview` serves that already-built directory; rerun `verify` after changes before checking the production preview. These commands do not publish anything.

Check navigation, project images and captions, mobile layout, and both PDF and Word resume downloads. See [guide.md](guide.md) for editing content.

## 3. Publish the GitHub Pages site first

The repository already contains `.github/workflows/deploy.yml`. It installs dependencies, builds the website, uploads `dist/`, and deploys to Pages. Pushes to `main` or `master` trigger it; your current branch is `main`.

1. Open [the portfolio repository](https://github.com/Rxnceeee/rxnceeee.github.io).
2. Go to **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. In your local checkout, review the changes:

```sh
git status
git diff
npm run verify
```

4. Stage the website and documentation you intend to publish. The example below includes the redesigned application and its new assets:

```sh
git add README.md setup.md guide.md index.html package.json package-lock.json src public scripts .github/workflows/deploy.yml
git diff --cached --stat
git diff --cached
```

Review before continuing: the deployed `public/` folder contains the resumes and images visitors can download. The separate `github-profile/` package can be committed too, but installing it on your GitHub profile is a separate step described in [guide.md](guide.md#9-install-the-github-profile-readme).

5. Commit and push the reviewed changes:

```sh
git commit -m "Update portfolio and deployment documentation"
git push origin main
```

6. In **Actions**, open **Deploy portfolio to GitHub Pages** and wait for both jobs to succeed.
7. Check `https://rxnceeee.github.io` before connecting your domain. If the code is already pushed, you can also select this workflow and use **Run workflow** on `main`.

Do not upload source files to Spaceship or commit `dist/` for this workflow. GitHub builds the deployment artifact from the repository.

## 4. Find the active DNS provider

In Spaceship, open **Advanced DNS**, select your domain, and inspect its nameservers. If Spaceship manages its DNS, use **DNS records → Custom records → Add record** for the entries below. Choose the type, enter the host/value, and save each entry. [Spaceship DNS instructions](https://www.spaceship.com/en-GB/knowledgebase/dns-records-types/).

If the domain uses another provider's nameservers, add records at that provider instead. Purchasing a domain at Spaceship does not necessarily mean Spaceship currently manages its DNS. You do not need to switch nameservers for this guide. [Spaceship nameserver guidance](https://www.spaceship.com/en-GB/knowledgebase/connect-domain-custom-nameservers/).

Keep existing email records such as MX, SPF, DKIM, and DMARC. The changes below concern the website's root and `www` addresses.

## 5. Verify your domain ownership

1. Open your **personal GitHub account Settings → Pages**, rather than the repository settings.
2. Select **Add a domain**, enter `example.com`, and follow the TXT verification instructions.
3. At your active DNS provider, create the TXT record using GitHub's exact host and value. In Spaceship's Host field, use the relative host label when the domain suffix is added automatically; do not duplicate the domain name.
4. Return to GitHub and select **Verify** once the TXT record resolves. Keep this record afterward.

The verification host typically resembles `_github-pages-challenge-Rxnceeee`; use the actual value GitHub displays, not a guessed verification token. [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

## 6. Connect your domain to the website

**First**, in the repository's **Settings → Pages → Custom domain**, enter `example.com` and select **Save**. Enter only the hostname, without `https://` or a path.

**Then** add these website records at the active DNS provider:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `rxnceeee.github.io` |

Use the default TTL, or **3600 seconds** if a value is required. `@` means the root domain. Replace conflicting parking/website records at those hosts; do not create wildcard records.

With both names configured, GitHub redirects `www` to the root domain selected above. Allow up to 24 hours for DNS propagation.

**No `CNAME` file is needed:** this repository deploys through a custom GitHub Actions workflow. Set the hostname in Pages settings instead. [GitHub custom-domain configuration and DNS values](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## 7. Enable HTTPS and check the result

Once the domain's DNS check succeeds and GitHub provisions its certificate, enable **Enforce HTTPS** in repository **Settings → Pages**. GitHub handles certificate provisioning; this setup does not require buying or uploading a separate certificate. Conflicting website DNS records can prevent provisioning. [GitHub HTTPS configuration](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

Open these addresses in your browser, replacing the placeholder domain:

```text
https://example.com
https://www.example.com
https://example.com/#work
https://example.com/resumes/Rance_Rios_Backend_Resume.pdf
https://example.com/resumes/Rance_Rios_DevOps_Resume.pdf
```

Confirm that the root site loads over HTTPS, `www` redirects to it, images appear, and downloads open correctly.

Optional checks from Linux/macOS with `dig` installed:

```sh
dig +short NS example.com
dig +short A example.com
dig +short CNAME www.example.com
curl -I https://example.com
curl -I https://www.example.com
```

Compare the A-record output with the four addresses in the table. The `www` CNAME should resolve to `rxnceeee.github.io` (a trailing dot is normal). On Windows, use `Resolve-DnsName example.com -Type A` in PowerShell.

## 8. Update portfolio links to your new domain

After the domain works, update the public website URL in:

| Location | Change |
| --- | --- |
| `index.html` | Change the `og:url` value to `https://example.com/`. |
| `github-profile/README.md` | Replace website links beginning `https://rxnceeee.github.io` with `https://example.com`, preserving paths and project anchors. |
| `scripts/build_resumes.py` | Update the visible portfolio hostname and hyperlink target, then regenerate both Word files and matching PDFs as described in `guide.md`. |
| Your GitHub profile | Update the Website field to your domain; copy the revised profile README into the profile repository. |

Keep `https://github.com/Rxnceeee` as your GitHub account link. Keep `rxnceeee.github.io` as the DNS CNAME target; it is still correct after adopting a custom domain.

The project's root-relative image and resume paths already work on a root custom domain. Leave Vite's default base path unchanged. If you later move the site beneath a URL subdirectory, revisit that configuration.

If you use `github-profile.zip`, recreate it from the updated profile files so it contains the new links. Then verify, commit, and push the website changes. Each later push to `main` triggers the same deployment workflow; no DNS update is needed for ordinary content changes.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `npm` is missing or the build rejects Node | Install the required Node version, reopen the terminal, and rerun `npm ci`. |
| Local page is blank | Read the terminal/browser errors; confirm you opened Vite's printed URL rather than double-clicking `index.html`. |
| Content check fails | Fix the missing image/resume path or project metadata named in the output. Do not delete the check to bypass it. |
| GitHub deployment fails | Open the failed workflow step; confirm Pages uses GitHub Actions and the pushed branch matches the workflow. |
| Images or downloads work locally but fail online | Commit the files under `public/`, check filename case, and verify the latest deployment finished. |
| Domain shows an old site or parking page | Check authoritative nameservers and the website records at the active DNS provider. Changing inactive records has no effect. |
| HTTPS is still unavailable | Wait for DNS/certificate provisioning; inspect extra root A/AAAA/ALIAS records or conflicting `www` records. Follow the linked GitHub HTTPS guide. |

This file documents deployment; creating it does not change your Spaceship DNS, GitHub Pages settings, or public site.
