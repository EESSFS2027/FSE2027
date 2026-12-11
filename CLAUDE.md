# FSE 2027 website

Static HTML/CSS/vanilla JS site (10 pages, shared `assets/site.css` and `assets/site.js`). No build step.
Read `HANDOFF.md` for the project rules.

## GitHub deployment workflow

- Repository: https://github.com/EESSFS2027/FSE2027 (remote `origin`, branch `main`)
- Live site: https://eessfs2027.github.io/FSE2027/ (GitHub Pages, served from the root of `main`; there is no other branch, no `/docs` folder and no build step)
- Git identity and the Windows Git Credential Manager (`manager`) are already configured on this machine. The first push may open a GitHub sign-in window; the user signs in there. Never ask for or type a password or token.

### Deploying a change

1. Edit files, preview locally with `python -m http.server 8765 --bind 127.0.0.1` from this folder.
2. `git status` and `git diff --stat`, then show the user what changed.
3. **Only after the user says to commit or publish**: `git add <files>`, `git commit -m "<short message>"`, `git push origin main`.
4. GitHub Pages rebuilds in about a minute. Check the live URL above.

### Rules

- Never commit, push, publish or deploy without Charlie's explicit permission, every time. Approval for one push does not cover the next.
- Never force-push (`--force`, `--force-with-lease`) and never rewrite history. Run `git fetch` and `git pull --ff-only` before pushing if the remote may have moved.
- Do not create another repository or branch for deployment, and do not change the Pages settings.
- Keep raw or very large photos out of the repo: make web copies in `assets/` (resize, JPEG quality ~72-76) and stage files by name, not `git add -A`, when raw files are nearby.
- Known: `assets/fse24/SK7_*.JPG` (5 large raw photos) are already in the remote and are not used by any page.
