# ReViSE project homepage

Static research homepage for **ReViSE: From Expert Intervention to Corrective Visual Supervision for Iterative Policy Improvement**. The research code is hosted separately at <https://github.com/ursulalujun/ReViSE>.

## Local preview

Open `index.html` directly, or serve this directory without installing anything:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000/`. The page uses only relative paths for local files and needs no build step. The demo gallery contains five LIBERO-PRO and five real-world retail videos.

## GitHub Pages

Upload `index.html`, `styles.css`, `site.js`, and the complete `assets/` directory to the root of `ursulalujun/ReViSE_Homepage`, preserving subfolders. In **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. Before uploading to the public repository, confirm the bundled paper and videos are the versions intended for release.
