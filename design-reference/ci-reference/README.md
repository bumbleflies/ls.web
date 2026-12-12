# CI and container reference

Copied from `bumbleflies/web` on 2026-12-12 as the proven static-site pattern.
Adapt, do not copy blindly:

- `IMAGE_NAME=bumblecode/ls.web`, tag prefix `ls.web-v`.
- Artifact, tar and cache names must use `ls.web` / `ls-web`.
- Keep the required contexts `Unit Tests / test` and
  `Docker Image Health Check / test`; the org ruleset requires them on every PR.
- The site has no `video/` directory; drop video-specific jobs and filters.
