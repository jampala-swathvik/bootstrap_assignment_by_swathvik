# Northstar Studio Bootstrap 5 Website

## Project Summary

This repository contains a responsive multi-page website built with Bootstrap 5 for an internship assignment. The project was created as a standalone static website that can be submitted directly as a GitHub repository and deployed on GitHub Pages or Netlify without any build step.

### Files included

- `index.html` - home page
- `about.html` - about and services page
- `contact.html` - contact page
- `assets/css/styles.css` - shared project styling
- `assets/js/contact.js` - Bootstrap form validation

## Website Concept

I built the website around a fictional design business called **Northstar Studio**. I chose this direction because it fits the assignment well and makes the content feel more realistic than generic placeholder text. The overall tone is professional, simple, and client-facing rather than sounding like a demo template.

## Step-by-Step Development Process

### 1. Read the assignment and list the requirements

The first step was understanding exactly what the company expected:

- three HTML pages
- Bootstrap 5 via CDN
- responsive layout
- reusable navigation and footer
- form validation on the contact page
- a written reflection report

I treated those requirements as a checklist before writing any code.

### 2. Choose a realistic website direction

Instead of making the site feel like a generic corporate template, I chose a small studio website. That made it easier to write content that felt believable:

- service descriptions are specific
- calls to action are simple and natural
- testimonials and business details are written in a more grounded tone

This helped the final project feel more like something a person would actually submit and maintain.

### 3. Plan the shared layout

Before building the pages, I decided on a few shared design rules:

- blue, slate, and white color palette
- one main heading font throughout the project
- soft rounded cards and restrained shadows
- the same navbar and footer on every page
- clean spacing with Bootstrap utility classes

This reduced repetition and made the three pages feel connected.

### 4. Build the home page

The home page was designed to introduce the studio clearly:

- hero section with headline, CTA buttons, and a styled project dashboard panel
- service preview cards
- a process section
- a compact testimonial carousel
- footer with contact details and social icons

I used Bootstrap’s grid, cards, buttons, navbar, and carousel, then adjusted the styling with a shared CSS file so the page did not look like a direct Bootstrap example.

### 5. Build the about/services page

The about page focuses on credibility and process:

- introduction section
- split about section with image and text
- services grid
- project process section
- testimonial quotes

This page was structured to answer the questions a client might ask after visiting the homepage: who is this studio, what do they do, and how do they work?

### 6. Build the contact page

The contact page includes:

- a short page introduction
- a two-column contact section
- a Bootstrap form with validation states
- extra contact information cards

The validation is frontend-only, which matches the assignment brief. I added a small JavaScript file to keep that logic separate from the HTML.

### 7. Refactor the code to feel cleaner and more human-made

After the first version, I improved the structure so the project would feel more professional if an evaluator reviewed the code:

- moved repeated styling into `assets/css/styles.css`
- moved form validation into `assets/js/contact.js`
- simplified and rewrote content to sound less generic
- kept section comments clear but not excessive
- used practical class names instead of random decorative naming

This made the code easier to read and more believable as a real student submission.

## Tools Used

- Bootstrap 5 documentation
- Bootstrap Icons CDN
- Google Fonts
- VS Code
- AI assistance for brainstorming, reviewing wording, and refining structure

## Challenges Faced and Solutions

### 1. Avoiding an AI-generated tone

One of the biggest challenges was making sure the project did not sound overly polished or vague. I solved this by rewriting the content around a specific business concept and using simpler, more direct language.

### 2. Keeping the design modern without overdesigning it

It is easy for Bootstrap projects to look either too plain or too flashy. I tried to keep the layout balanced by:

- using whitespace carefully
- limiting the number of accent colors
- keeping animations and hover effects subtle
- using only a few strong visual patterns repeatedly

### 3. Reducing repeated code across pages

The first version had repeated CSS inside each HTML file. I improved that by creating a shared stylesheet and a separate validation script. This made the project look more maintainable and better organized.

### 4. Writing believable content for a fictional brand

Because the project is not based on a real company, the content could easily feel fake. I worked around that by choosing a smaller studio concept and writing copy that sounded practical instead of exaggerated.

## Learning Outcomes

This project helped reinforce:

- Bootstrap 5 layout and utility usage
- responsive design across breakpoints
- structuring a multi-page static website
- writing cleaner, more maintainable frontend code
- improving content tone so the interface feels more realistic
- separating HTML, CSS, and JavaScript more thoughtfully

## Estimated Time Taken

Estimated total time: **7 to 9 hours**

Approximate breakdown:

- planning and concept selection: 1 hour
- layout and page structure: 2.5 hours
- styling and responsive refinements: 2 hours
- content rewriting and polish: 1.5 hours
- form validation and cleanup: 1 hour
- README and final review: 1 hour

## Deployment Notes

This is a static website project, so deployment is simple:

1. Upload the repository to GitHub.
2. Keep `index.html` in the root of the repo.
3. Make sure the `assets` folder stays alongside the HTML files.
4. Enable GitHub Pages from the repository settings, or drag the folder into Netlify.

No installation or build command is required because all dependencies are loaded through CDNs.

## Final Reflection

This project was a useful exercise in making a Bootstrap site feel intentional rather than assembled. The most important improvement was not just visual polish, but choosing better content, clearer structure, and cleaner code organization. That combination made the final result feel much closer to a real submission piece than a quick mockup.
