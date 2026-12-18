# Md Zubayer Hossain Khan — Personal Portfolio

A responsive personal portfolio website built with HTML, CSS, and vanilla JavaScript for the STEM205 Introduction to Programming final project.

## Files

- `index.html` — page content and sections
- `style.css` — layout, colors, responsive design, and animations
- `script.js` — project data, category filter, search, and interactive behavior
- `assets/profile.webp` — profile photo
- `assets/Zubayer_Resume.pdf` — résumé PDF

## Run locally

Open `index.html` in a web browser. The site does not require a build step or package installation.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository (for example, `zubayer-portfolio`).
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the complete `assets` folder. Keep the file and folder names unchanged.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish. The public URL will look like `https://YOUR-USERNAME.github.io/zubayer-portfolio/`.
7. Open the URL in a private/incognito browser window to check that it loads without signing in.

## Interactive feature: project filter

The project section has category buttons and a search field. The `renderProjects()` function loops through the project list, checks the selected category and search text with conditional logic, and creates cards for matching projects. If no projects match, it displays a friendly empty-state message.

To add a project, add another object to the `projects` array near the top of `script.js`. Use category values such as `web`, `programming`, and `data`.

## Before submitting

- Confirm your GitHub Pages URL works in a private browser window.
- Click the résumé link and make sure the PDF opens.
- Test each project filter and the search field.
- Replace or add project entries only when you have real completed work to show.
- Check the LinkedIn URL and contact details.
- If any résumé details change, replace `assets/Zubayer_Resume.pdf` with the updated PDF using the same filename.
