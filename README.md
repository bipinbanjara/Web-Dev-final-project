# Himalayan Frames - Photo Selling Website

## Description

Himalayan Frames is a simple, responsive photo shop website made as a Web Development class project. It has 15 photo listings with prices in Nepali rupees (NPR). Visitors can add photos to a demo cart and see the item count and total price.

## Features

- A home section, photo collection, and about section
- 15 photo listings with titles and NPR prices
- Add to cart buttons that update the cart count and total
- Buy now buttons with a demo order message
- Click a photo to view it larger in a lightbox
- Responsive photo grid for desktop, tablet, and mobile screens
- Friendly placeholders until the photo files are added

## Technologies Used

- HTML5 for page content
- CSS3 for styling, Flexbox, and CSS Grid
- JavaScript for the demo cart and missing-photo placeholders

## Project Files

- `index.html` - website structure and 15 photo listings
- `style.css` - colors, layout, grid, flexbox, and responsive styles
- `script.js` - add-to-cart behavior
- `images/` - folder for the website photo files

## Add Your Photos

The website looks for numbered filenames inside `images/`. The current 15 files are named `photo1.jpg` through `photo12.jpg`, plus `photo13.png`, `photo14.png`, and `photo15.png`.

If you add more images, use the extension that matches the actual file format and update its `src` in `index.html`. Renaming a HEIC file to `.jpg` does not convert its format. You can change each photo title and price in `index.html`. Keep the button's `data-price` value the same as the displayed price so the cart total stays correct.

## Run the Project

1. Download or clone this repository.
2. Put the 15 numbered image files in `images/` using the filenames above.
3. Open `index.html` in a web browser.

No installation or extra software is needed. The cart and Buy now buttons are front-end demos; they do not take payments or save orders.

## GitHub

To submit the project, create a GitHub repository, add all project files including this `README.md`, and share the repository link with your teacher.
