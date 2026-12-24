# Saimun Islam — Graphics Designer Portfolio

Dark premium portfolio + biodata/CV site. Mobile & desktop optimized. Ready for GitHub Pages (static site, no build needed).

Files:
- `index.html` — page structure & content
- `style.css` — design & responsive styles (+ print CV style)
- `script.js` — **your name/info/skills live at the very top (`PROFILE` + `SKILLS`) — edit only there**
- `images/profile.jpg` — put your photo here (see below)

## 1) Nijer tothyo bosaben (patri dekhanor agey obossoi!)

`script.js`-er shuru-te `PROFILE` object-e egulo puron korun:
height (উচ্চতা), weight (ওজন), bloodGroup (রক্তের গ্রুপ), dob, age, religion,
maritalStatus, education, address, permanentAddress, experience,
phone + phoneIntl (দেশের কোডসহ, উদা: `8801XXXXXXXXX`), email, languages.

`SKILLS` list-e tool er naam + level (%) bodlate paren.

## 2) Nijer photo bosaben

1. Apnar personal chhobi `images/profile.jpg` name-e ei folder-e rakhun
   (folder na thakle `images` naam-e ekta folder banan).
2. Chhobi na thakle site-e "SI" placeholder dekhabe — chhobi dilei auto bodle jabe.
3. Bhalo result-er jonno chhobi square (1:1) ba portrait hole bhalo.

## 3) Nijer design-er kaj bosaben

Ekhon portfolio card-gulo designed placeholder (CSS art). Nijer kaj bosate:
- Card-er `<div class="art ...">...</div>` er bodole `<img src="images/your-work.jpg" alt="...">` bosan,
  chhobigulo `images/` folder-e rakhun.
- `data-title` / `data-desc`-e kajer naam o bornona likhun.
- Category: `logo`, `poster`, `social`, `branding` — filter button auto kaj korbe.

## 4) GitHub-e host korben (GitHub Pages — free)

1. github.com-e login kore **New repository** banan (name: `saimun-islam-portfolio`).
2. **Upload files** → ei folder-er `index.html`, `style.css`, `script.js`, `README.md`
   ar `images/` folder upload korun → Commit.
3. Repo-r **Settings → Pages** → Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)` → Save.
4. 1-2 minute por link paben: `https://YOUR-USERNAME.github.io/saimun-islam-portfolio/`
5. Oi link-tai patri / client-der pathiye din. `Print / Save CV` button-e biodata print/PDF hobe.

> Tip: kisu bodlale GitHub-e file edit kore commit korlei site auto update hobe.

## Local check

Folder-e `index.html` browser-e khullei dekhte parben — server lagbe na.
