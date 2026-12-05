# Hosting the Embolden site on GitHub Pages

This folder is ready to publish. GitHub builds the site for you on every push, so you never upload the `dist` folder yourself.

Your site will live at `https://<your-username>.github.io/<repo-name>/`.

---

## Step 1: Create an empty repository on GitHub

1. Sign in at https://github.com.
2. Click **+** (top right) → **New repository**.
3. Name it, for example `embolden-site`.
4. Choose **Public**. GitHub Pages is free for public repositories; private repositories need a paid plan.
5. Leave **"Add a README"**, **.gitignore** and **license** unticked. The folder already has these, and an empty repo avoids conflicts.
6. Click **Create repository**. Keep the page open; you'll need its URL in step 3.

## Step 2: Turn the folder into a Git repository

Open PowerShell in this folder (`embolden-site`) and run these one at a time.

Tell Git who you are (one-time, use your GitHub name and email):

```powershell
git config --global user.name "Your Name"
```

```powershell
git config --global user.email "you@example.com"
```

Start the repository and make the first commit:

```powershell
git init -b main
```

```powershell
git add .
```

```powershell
git commit -m "Embolden website"
```

`node_modules` and `dist` are excluded automatically by `.gitignore`, so the upload stays small.

## Step 3: Push to GitHub

Replace `<your-username>` and `<repo-name>` with yours (the exact URL is on the page from step 1):

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
```

```powershell
git push -u origin main
```

The first push opens a browser window to sign in to GitHub. Approve it and the push continues.

## Step 4: Switch on GitHub Pages

1. On your repository page, open **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment** → **Source**, choose **GitHub Actions**.

That's the only setting. Don't pick "Deploy from a branch".

## Step 5: Watch it deploy

1. Open the **Actions** tab of your repository.
2. You'll see **Deploy to GitHub Pages** running. It takes about 1–2 minutes.
   - If it ran before you finished step 4 and failed, click the run → **Re-run all jobs**.
3. When it shows a green tick, go back to **Settings → Pages**. Your live link appears at the top: `https://<your-username>.github.io/<repo-name>/`

## Updating the site later

Edit the files, then:

```powershell
git add .
```

```powershell
git commit -m "Describe what changed"
```

```powershell
git push
```

GitHub rebuilds and republishes automatically within a couple of minutes.

---

## Optional: use your own domain (embolden.in)

1. In **Settings → Pages → Custom domain**, enter `embolden.in` (or `www.embolden.in`) and save.
2. At your domain provider, add DNS records:
   - For `www.embolden.in`: a **CNAME** record pointing to `<your-username>.github.io`
   - For `embolden.in` (no www): four **A** records pointing to
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Wait for DNS to update (minutes to a few hours), then tick **Enforce HTTPS** in Settings → Pages.

Pointing embolden.in here replaces the current embolden.in site, so only do this when you're ready to switch over.

## If something goes wrong

| Problem | Fix |
| --- | --- |
| `git push` asks for a password and rejects it | GitHub no longer accepts passwords. Let the browser sign-in window handle it, or install GitHub Desktop and sign in there. |
| Actions run fails at "Deploy" | Check step 4: Source must be **GitHub Actions**. Then re-run the job. |
| Page shows a 404 | Wait a minute after the green tick, and make sure the URL ends with `/<repo-name>/`. |
| Site loads but looks unstyled | Hard-refresh with Ctrl + F5 to clear old cached files. |
