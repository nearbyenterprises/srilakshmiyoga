# Sri Lakshmi Yoga website

A plain HTML/CSS rebuild of srilakshmiyoga.com, made from the WordPress.com export of February 14, 2020. There is no build step: the files in this folder are the website. Open `index.html` to start.

The page addresses match the old WordPress ones (`/about/`, `/classes/yoga-1/`, `/contact/`, the blog posts and so on), so old links and Google results keep working.

## What's in the folder

- `index.html`, with one folder per page, each holding its own `index.html`
- `assets/css/style.css`: colours, fonts and layout. The colours are at the top of the file.
- `assets/js/forms.js`: makes the Contact, Register and Course Feedback forms work (see "Forms" below)
- `assets/images/`: the original photos, downloaded from your old WordPress.com media library
- `assets/fonts/`: Gentium Book Basic, the font your old site used (free under the SIL Open Font License)
- `404.html`: the "page not found" page

## Changing your email, Facebook page or domain

- **Email and Facebook:** open `assets/js/site-config.js` in Notepad and change the two lines at the top. That one file updates every email link on every page and the address the forms send to.
- **Domain:** you don't need to change anything in the files. Every link is relative, so the site works on any domain. Just connect your new domain at your host (see the options below).

## Changing the home page

- **Banner photo:** replace `assets/images/home-banner.jpg` with your own photo, using the same file name. A wide landscape photo works best, at least 2000 pixels wide. The page shows a strip across the middle of the photo, so keep the important part near the centre.
- **Welcome note, testimonials and class cards:** these are in `index.html`. Open it in Notepad and search for "Welcome back", "To add a testimonial" or "class-card". Small notes in the file show what to copy and change.

## Opening it on your computer

Double-click `index.html`. Every link points to a real file, so you can click through the whole site straight from the folder, without uploading it first.

## Option A: upload to 100webspace

1. Log in to the 100webspace Control Panel and open **File Manager**. You can also connect by FTP with FileZilla, using the FTP details listed in the Control Panel.
2. Open your domain's web folder. It is usually called `www/srilakshmiyoga.com` or `public_html`.
3. Delete or rename the placeholder `index.html`/`index.php` if there is one.
4. Upload **everything inside** this folder (not the folder itself), keeping the sub-folders. The quickest way in File Manager is to upload `sri-lakshmi-yoga-site.zip` and use **Extract**. Afterwards, `index.html` must sit directly in the web folder.
5. Visit your domain. If the domain still points to WordPress.com, update its DNS or nameservers at your registrar so it points to 100webspace. The 100webspace Control Panel shows the values to use.

## Option B: publish free with GitHub Pages

1. Sign in at github.com and create a **new public repository**, for example `srilakshmiyoga`.
2. Click **uploading an existing file** and drag in **everything inside** this folder, including the `assets` folder and the hidden `.nojekyll` file. Then click **Commit changes**.
   - The browser uploader skips hidden files. If `.nojekyll` didn't upload, the site still works without it.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute, the site is live at `https://<your-username>.github.io/srilakshmiyoga/`.
5. To use your own domain, enter `srilakshmiyoga.com` under **Settings → Pages → Custom domain**. Then follow GitHub's instructions to add the DNS records at your domain registrar.

All links inside the site are relative, so it works in a sub-folder (like the github.io address), at the root of your own domain, or opened straight from your computer.

## Forms

A static website can't send email by itself, so the forms have two modes:

- **Out of the box:** pressing Submit opens the visitor's email program with a message to hello@srilakshmiyoga.ca. All their answers are already filled in, so they just press Send.
- **Recommended:** create a free form at https://formspree.io and copy its endpoint (it looks like `https://formspree.io/f/abcdwxyz`). Paste it between the quotes on the `FORM_ENDPOINT` line near the top of `assets/js/forms.js`. Submissions will then arrive in your inbox directly, and the visitor sees a "Thank you" message.

The email address is set in `assets/js/site-config.js`.

## Editing text

Each page is a normal HTML file, so you can edit it in any text editor (VS Code, Notepad++) or directly on GitHub. The menu and footer are repeated in every page. If you add a page, copy an existing one from the same folder depth and change the title and content.
