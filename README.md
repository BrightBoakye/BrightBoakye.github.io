# Bright Boakye Dankwah: personal site

Built with [Hugo](https://gohugo.io/) and the [PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme. Vercel publishes the site on every push to `main` and makes a preview of every other branch.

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

The post is live in a minute or two. Progress shows in your Vercel dashboard.

Things to know:

- **Drafts are not private.** They stay off the site, but anyone who can see this repository can read them. Keep the repository private, or keep sensitive drafts out of it.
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
| Headline, introduction, LinkedIn, email | `hugo.yaml` |
| Home and About pictures | Drop a file in `assets/hero/home/` or `assets/hero/about/` |
| Colours and look | `assets/css/extended/cyberpunk.css` |

### Your picture or GIF

Drop one file (GIF, image or short .webm/.mp4 clip) into `assets/hero/home/`. Any file name works. A tall 4:5 picture fits best. Keep it under about 2 MB, or phones will load it slowly. Describe it under `heroAlt` in `hugo.yaml`. Moving pictures get a pause button, and visitors who ask for less motion see a still frame.

Use a picture you made or have permission to publish. Game screenshots and actors' faces belong to other people, and the site is public.

### Projects

To add a project, copy an existing entry in `data/projects.yaml`, change the text, then commit and push.

## First-time setup on Vercel

1. Push this repository to GitHub. It can be private.
2. On [vercel.com](https://vercel.com), sign in with GitHub on the free Hobby plan, choose **Add New > Project** and import the repository.
3. Set the project name. It becomes the address, for example `brightboakye.vercel.app` if that name is free.
4. Leave the build settings alone, because `vercel.json` sets them, and choose **Deploy**.

If the build says "No site address found", open **Settings > Environment Variables**, turn on access to System Environment Variables and deploy again.

To preview a change before it goes live, push it to another branch:

```powershell
git switch -c my-change
git push -u origin my-change
```

Vercel's free plan is for personal, non-commercial sites. A site that sells something needs a paid plan.

## Add a custom domain later

Add it in the Vercel project under **Settings > Domains** and create the DNS records it shows. Deploy again so the site's links use the new address. HTTPS is automatic.

## Update Hugo and the theme

```powershell
git submodule update --remote themes/PaperMod
hugo server -D
```

Check the site, then commit. Do not edit files inside `themes/`. This site replaces a few theme templates with its own in `layouts/`, mainly so that no inline scripts are needed.

The Hugo version used for publishing is `HUGO_VERSION` in `vercel-build.sh`.

## Security

- Security headers, including the Content Security Policy, are in `vercel.json`. The policy is repeated in `layouts/_partials/head.html`; change both together. It allows files from this site only, so embeds and outside scripts will not load.
- `/.well-known/security.txt` is created on each build from the email in `hugo.yaml`. It expires after 11 months, so publish at least once a year.
- No secrets are needed to build the site. `vercel-build.sh` checks Hugo's checksum before using it.
