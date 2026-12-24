# brightboakye.github.io

Personal site and blog of Bright Boakye Dankwah. Built with [Hugo](https://gohugo.io/) and the [PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme. Every push to `main` publishes the site through GitHub Actions.

## Set up a computer (once)

1. Install Git and Hugo. On Windows:

   ```powershell
   winget install Git.Git
   winget install Hugo.Hugo.Extended
   ```

2. Close and reopen the terminal, then download the site with its theme:

   ```powershell
   git clone --recurse-submodules https://github.com/BrightBoakye/BrightBoakye.github.io.git
   ```

If the theme folder is empty, run `git submodule update --init` inside the site folder.

## See the site on your computer

```powershell
hugo server -D
```

Open <http://localhost:1313>. The page updates as you save files. `-D` includes drafts. Press Ctrl+C to stop.

## Write and publish a post

1. Create the file. The folder sets the category and the headings you start with:

   ```powershell
   hugo new incident-breakdowns/my-post-name.md
   hugo new write-ups/my-post-name.md
   hugo new essays/my-post-name.md
   ```

   The file name becomes the address: `/posts/my-post-name/`. Do not use the same name in two folders.

2. Open the file from the `content` folder and write. Fill in `title`, `tags` and `summary` at the top.
3. When it is ready, change `draft: true` to `draft: false`.
4. Publish:

   ```powershell
   git add .
   git commit -m "Add post: my post name"
   git push
   ```

The post is live in a minute or two. Progress shows in the repository's **Actions** tab.

Things to know:

- **Drafts are not private.** They stay off the site, but anyone can read them in this public repository. Keep sensitive drafts out of it.
- **A post dated in the future does not appear** until the first push after that time.
- **Pin a post** to the top of the home page with `pinned: true`.
- **Raw HTML is ignored** in posts. Use markdown.

### Pictures

Put the file in `static/images/`, then write:

```markdown
![What the picture shows](/images/my-picture.png)
```

Readers can click it to see it full size. For a cover, which also shows when the post is shared, fill in the `cover` lines at the top of the post.

### The notice on incident breakdowns

New incident breakdowns include this line. Set the date to the day you last checked the reporting.

```markdown
{{< incident-notice date="2026-12-24" >}}
```

## Change other parts of the site

| To change | Edit |
| --- | --- |
| Projects | `data/projects.yaml` (the first three with `featured: true` show on the home page) |
| Ventures | `data/ventures.yaml` |
| "What I'm building toward" | `data/vision.yaml` |
| About page | `content/about.md` |
| Tagline, LinkedIn, email, photo, home page picture | `hugo.yaml` |
| Colours and look | `assets/css/extended/cyberpunk.css` |

To add a project, copy an existing entry in `data/projects.yaml`, change the text, then commit and push.

## First-time GitHub settings

1. Create a public repository named `BrightBoakye.github.io`.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`, then check that **Enforce HTTPS** is on.

## Add a custom domain later

1. In **Settings > Pages**, enter the domain, and add the DNS records GitHub shows you.
2. Run the deploy again from the **Actions** tab. The site picks up the new address by itself.
3. Change `baseURL` in `hugo.yaml` to match, so local builds use it too.
4. Put Cloudflare (free plan) in front and set these response headers: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff` and `Referrer-Policy`. GitHub Pages cannot set them.

## Update Hugo and the theme

```powershell
git submodule update --remote themes/PaperMod
hugo server -D
```

Check the site, then commit. Do not edit files inside `themes/`. This site replaces a few theme templates with its own in `layouts/`, mainly so that no inline scripts are needed.

The Hugo version used for publishing is `HUGO_VERSION` in `.github/workflows/deploy.yml`.

## Security

- The Content Security Policy is in `layouts/_partials/head.html`. It allows files from this site only, so embeds and outside scripts will not load.
- `/.well-known/security.txt` is created on each build from the email in `hugo.yaml`. It expires after 11 months, so publish at least once a year.
- The workflow uses only the built-in `GITHUB_TOKEN`, and its actions are pinned to exact commits.
