# SOUL STUDIO — Static Portfolio Website

A responsive multi-page portfolio built with HTML5, CSS3 and vanilla JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About the creator
- `services.html` — Services
- `portfolio.html` — Portfolio and Drive collections
- `films.html` — YouTube short films
- `contact.html` — Contact links and WhatsApp message form

## Personalise with your own assets
1. Replace `assets/images/logo.svg` with your official logo. Keep the filename `logo.svg`, or update the logo paths in each HTML page if using another filename.
2. Add your portrait photo as `assets/images/profile.jpg`. The About page currently contains a clearly labelled portrait placeholder. Replace the `.portrait-placeholder` block in `about.html` with `<img src="assets/images/profile.jpg" alt="Ven. Sugatha Thero" style="width:100%;height:100%;object-fit:cover">`.
3. Replace the illustrative Unsplash images in `index.html` and `portfolio.html` with your own project photos. These sample images are visual placeholders and are not presented as your work.
4. Review the Instagram URL in `contact.html` and `index.html` footer if your preferred profile URL differs.

## Run locally
Open `index.html` in a browser. For best results, use a simple static local server or VS Code Live Server. No build step or package installation is required.

## Deploy
Upload the entire `soul-studio` folder to GitHub Pages, Netlify, or Vercel as a static site. The site uses relative asset paths and does not require a backend.

## Contact form behaviour
The contact form validates the fields in the browser and opens WhatsApp with a prepared message to `+94 77 183 5854`. It does not save form submissions to a database or send email.

## Notes
- Google Fonts and Unsplash preview images require an internet connection.
- YouTube videos are embedded from the supplied video IDs.
- Project Drive links are the links supplied for the photography and video collections.
- The site respects `prefers-reduced-motion` and includes keyboard support for the mobile menu.
