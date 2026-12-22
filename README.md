# SHMK Group — Official Corporate Website

Static 5-page bilingual (**English + Hindi**) corporate website built with pure HTML5, CSS3, and JavaScript — no backend, database, or build step required.

## Structure

```text
SHMK GROUP/
├── index.html              # Home
├── about.html              # About Us (History, Mission, Vision, Values, Goals)
├── businesses.html         # Our Businesses (6 Core Divisions + 2 Future Initiatives)
├── leadership.html         # Founder & CEO Profile (Er. Shubham Kumar Verma)
├── contact.html            # Contact Us (Email & WhatsApp Enquiry Composer)
├── assets/
│   ├── images/             # Editorial corporate visuals + founder monogram plate
│   ├── logo/               # Vector emblem, light/dark logos, favicon
│   └── icons/
├── css/
│   └── style.css           # Brand design system (#FFFFFF, #F3F0FF, #C4B5FD, #6D4AFF, #292044, 1400px)
└── js/
    └── script.js           # Bilingual EN/HI engine, mobile menu, filters, composer
```

## Quick Customization

1. **Email & WhatsApp**: Update `SHMK_CONFIG` at the top of `js/script.js` and replace `shmkgroupofindustries@gmail.com` in the HTML footers and `contact.html`.
2. **Social Links**: Replace the `#` URLs inside `.social-links` in `contact.html` with your official LinkedIn, Instagram, YouTube, and X profiles.
3. **Founder Portrait Photo**: Replace `assets/images/founder-emblem.svg` references in `index.html` and `leadership.html` with your real photo saved as `assets/images/founder-portrait.jpg`.
4. **Custom Logo**: Replace `assets/logo/shmk-mark.svg` and `assets/logo/favicon.svg` if you have an existing logo file.

## Free Static Hosting

All paths are relative and lowercase, making the site ready for any static host:
- **GitHub Pages**: Push this folder to a repository and enable Pages from the `main` branch.
- **Netlify**: Drag and drop the `SHMK GROUP` folder into Netlify Drop, or connect the Git repository.
- **Cloudflare Pages**: Connect the repository with no build command and output directory `/`.
