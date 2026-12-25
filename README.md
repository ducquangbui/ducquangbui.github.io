# Personal page of Duc-Quang Bui

Built with [Jekyll](https://jekyllrb.com/) and [al-folio](https://github.com/alshedivat/al-folio), from the layout of [tramngo-maths.github.io](https://tramngo-maths.github.io/). MIT licence, see `LICENSE`.

## Put it online

1. On GitHub, create a public, empty repository named `USERNAME.github.io` (your own account name; no README).
2. In a terminal, from this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "First version"
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   git push -u origin main
   ```

3. In the repository, open the Actions tab and wait until "Deploy site" is green. It creates the `gh-pages` branch.
4. In Settings > Pages, choose "Deploy from a branch", then `gh-pages` and `/ (root)`.

The site is then at `https://USERNAME.github.io`. Every later change to `main` is published by itself.

## Change the content

| What | File |
| --- | --- |
| Introduction, positions, email, CV and profile links | `_pages/about.md` |
| Publications and preprints | `_bibliography/papers.bib` |
| Talks | `_pages/talks.md` |
| Research areas on the home page | `_data/research.yml` |
| Links to coauthors' pages | `_data/coauthors.yml` |
| Photo | `assets/img/portrait.jpg` |
| Colours | `_sass/_themes.scss` |

In `papers.bib`, `topic = {...}` puts a paper under a research area, `journal = {preprint}` marks a preprint, and `note = {To appear}` replaces the year by "to appear".
