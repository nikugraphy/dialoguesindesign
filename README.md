# Dialogues in Design — Website

Your site, fully replicated and ready to deploy for **free** on Netlify. You only pay for your domain (~£10–15/yr).

---

## 🚀 How to Deploy (One-Time Setup — ~20 minutes)

### Step 1 — Put files on GitHub

1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **New repository** → name it `dialoguesindesign` → **Create repository**
3. Upload all these files (drag and drop them into GitHub in your browser)
4. Click **Commit changes**

### Step 2 — Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) → sign up free (use "Continue with GitHub")
2. Click **Add new site** → **Import an existing project** → **GitHub**
3. Select your `dialoguesindesign` repository
4. Build settings will auto-detect — just click **Deploy site**
5. Your site will be live at a random URL like `quirky-name-123.netlify.app` within 2 minutes ✅

### Step 3 — Enable the CMS editor

1. In Netlify dashboard: **Site configuration** → **Identity** → **Enable Identity**
2. Scroll down to **Git Gateway** → **Enable Git Gateway**
3. Go to **Identity** → **Invite users** → invite your email address
4. You'll get an email — click it to set your password
5. Now visit `yoursite.netlify.app/admin` — this is your editing panel!

### Step 4 — Connect your domain

1. Buy `dialoguesindesign.com` from [Porkbun.com](https://porkbun.com) (~£10/yr)
2. In Netlify: **Domain management** → **Add a domain** → type `dialoguesindesign.com`
3. Netlify gives you 2–4 DNS records to add
4. Log into Porkbun → **DNS** → paste those records
5. Wait 10–30 minutes → your site is live at `dialoguesindesign.com` 🎉

---

## ✏️ How to Edit Content

Go to `dialoguesindesign.com/admin` and log in.

| Section | What you can do |
|---|---|
| **Blog Posts** | Write new posts, add cover images, publish/unpublish |
| **Podcast Episodes** | Add new episodes with YouTube links and descriptions |
| **Portfolio Projects** | Upload project images, descriptions, categories |
| **Art** | Upload artwork images with titles and mediums |

Every save automatically updates the live site within ~60 seconds.

---

## 📁 File Structure

```
/
├── index.html          ← Homepage
├── about.html          ← About page
├── portfolio.html      ← Portfolio
├── podcast.html        ← Podcast episodes
├── blog.html           ← Blog
├── art.html            ← Art
├── admin/
│   ├── index.html      ← CMS editor (visit /admin to use)
│   └── config.yml      ← CMS configuration
├── css/
│   ├── style.css       ← Shared styles, nav, footer
│   ├── home.css        ← Homepage styles
│   └── interior.css    ← Interior page styles
├── js/
│   └── main.js         ← Shared JavaScript
├── content/
│   ├── blog/           ← Your blog posts (added via CMS)
│   ├── podcast/        ← Podcast episodes (added via CMS)
│   ├── portfolio/      ← Portfolio projects (added via CMS)
│   └── art/            ← Artwork (added via CMS)
├── images/
│   └── uploads/        ← Images uploaded via CMS
├── build.js            ← Runs at deploy time to index content
├── package.json
└── netlify.toml        ← Netlify configuration
```

---

## 📝 Adding Blog Posts Going Forward

**Option A — Via CMS (easiest):**  
Go to `/admin` → Blog Posts → New Blog Post → write and publish

**Option B — Via GitHub:**  
Create a file in `content/blog/` named `YYYY-MM-DD-your-title.md` with this format:
```
---
title: Your Post Title
date: 2026-06-01
excerpt: A short summary shown on the blog listing page.
cover: /images/uploads/your-image.jpg
---

Your full post content here in plain text.

You can use **bold**, *italic*, and [links](https://example.com).
```

---

## 💡 Tips

- Your existing Wix blog posts still link through on the blog page — they'll open on Wix. Once you've re-published them via the CMS, you can remove those links.
- The contact form works automatically — Netlify captures submissions and emails them to you (set up under **Forms** in Netlify dashboard).
- To change your email, photo, or bio, edit `about.html` directly on GitHub.
- Netlify free plan = 100GB bandwidth/month, 300 build minutes — more than enough for this site.

---

**Questions?** The site is plain HTML/CSS/JS — no framework, no build tools to learn. If you get stuck on any step, the [Netlify docs](https://docs.netlify.com) are excellent.
