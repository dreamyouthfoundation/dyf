# Dream Youth Foundation Website

Static website (HTML, CSS, JavaScript). No build step, works on GitHub Pages in a repository subdirectory because all paths are relative.

## Structure
```
index.html  about.html  committee.html  activities.html  contact.html
assets/css/style.css      colors and layout (edit variables at the top)
assets/js/data.js         committee members (edit here)
assets/js/script.js       menu, animations, form notice
assets/images/logo.png    official logo (do not stretch)
assets/images/committee/  member photos
.nojekyll
```

## Deploy on GitHub Pages
1. Create a repository and upload all files (keep the folder structure; `index.html` at the top level).
2. Open Settings > Pages. Under Source choose "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
3. After about a minute the site is live at `https://USERNAME.github.io/REPOSITORY/`.

## Update committee members
Open `assets/js/data.js`. Each member is one line: `{name, role, photo}`. Put the photo (square, about 360x360 px, JPG) in `assets/images/committee/` and use the same filename. The Home page shows the first group (Leadership).

## Update text, contact details, events
Edit the HTML files directly. Search for "Placeholder" to find content waiting for real details (founding story, programs, events, Founder/Chief Adviser). Contact details also appear in the footer of every page.

## Contact form (Formspree)
GitHub Pages cannot send email by itself. To connect the form:
1. Sign up at https://formspree.io and create a form.
2. In `contact.html` replace `YOUR_FORM_ID` in the form `action` with your form ID.
Until then the form shows a notice and sends nothing.

## Google Maps
On Google Maps search your address > Share > Embed a map > copy the `<iframe>`. In `contact.html`, replace the `<div class="map">` block with it.

## Colors
Taken from the logo: navy `#0d1730`, blue `#2450c8`, coral `#f55c47`, gold `#e6a817`.
