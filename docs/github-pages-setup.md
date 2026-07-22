# Setting up GitHub Pages

The site deploys itself with GitHub Actions (`.github/workflows/deploy.yml`) every time you push to `main`. You only need to change a few settings on GitHub once.

## 1. Turn on GitHub Pages

1. Open the repo on GitHub: **LyranovaTech/lyranovatech.github.io**.
2. Go to **Settings → Pages** (in the left sidebar).
3. Under **Build and deployment → Source**, choose **GitHub Actions**. Don't choose "Deploy from a branch".

## 2. Run the deploy again

A push made before Pages was switched on starts a deploy that will probably fail.

1. Go to the **Actions** tab.
2. Open the latest **deploy** run. If it shows a red ❌, click **Re-run all jobs**.
3. Wait for a green ✅. It usually takes 1–3 minutes.

## 3. Connect the domain (lyranova.com.au)

**At the domain registrar's DNS settings**, add these records:

| Type  | Name | Value              |
|-------|------|--------------------|
| A     | @    | 185.199.108.153    |
| A     | @    | 185.199.109.153    |
| A     | @    | 185.199.110.153    |
| A     | @    | 185.199.111.153    |
| CNAME | www  | lyranovatech.github.io |

**Back in Settings → Pages on GitHub:**

1. Under **Custom domain**, enter `lyranova.com.au` and click **Save**.
2. Once the DNS check passes, tick **Enforce HTTPS**. DNS can take anywhere from a few minutes to a few hours to update.

## 4. Check the site

- Visit https://lyranova.com.au and click through the pages.
- Send a test message through the contact form to check it reaches you through Formspree.

## Testing on the GitHub address (before DNS)

The repo belongs to the **LyranovaTech** account and is named `lyranovatech.github.io`, so GitHub serves it as that account's main site:

**https://lyranovatech.github.io/**

To test there before DNS is ready:

1. Do steps 1 and 2 above.
2. Leave **Custom domain** empty in Settings → Pages. Once it's filled in, GitHub redirects the github.io address to the custom domain, which won't load until DNS is set up.
3. Open https://lyranovatech.github.io/ and click through the pages.

## Verifying the domain from the command line

These commands work in PowerShell on Windows.

**1. Check the DNS points to GitHub**

```powershell
nslookup lyranova.com.au
nslookup www.lyranova.com.au
```

For the first, you should see four addresses starting `185.199.1`. For the second, you should see `lyranovatech.github.io`.

**2. Check the domain shows your site**

```powershell
curl.exe -sI https://lyranova.com.au
```

Look for `HTTP/1.1 200 OK` and `server: GitHub.com`. That means GitHub Pages is serving the site.

**3. Check it's your page, not an old one**

```powershell
(Invoke-WebRequest https://lyranova.com.au).Content | Select-String "<title>[^<]*" | % { $_.Matches.Value }
```

You should see `<title>Lyranova — Freelance Solution Architect & Full-Stack Engineer`. The `&` may show as `&amp;`, which is fine.

**4. Check www redirects to the main domain**

```powershell
curl.exe -sI https://www.lyranova.com.au
```

Look for `301` and `location: https://lyranova.com.au/`.

**5. Check GitHub's own setting**

```powershell
gh api repos/LyranovaTech/lyranovatech.github.io/pages --jq "{cname, https_enforced, status}"
```

You want `cname` to be `lyranova.com.au`, `https_enforced` to be `true` and `status` to be `built`. This needs the GitHub CLI (`gh`), signed in with `gh auth login`.

If all five look right, everything is set up correctly.

## After setup

Every push to `main` runs lint and build, then deploys the site automatically. Check the **Actions** tab if a change doesn't appear.
