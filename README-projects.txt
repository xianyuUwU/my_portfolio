PROJECTS BOOKSHELF PAGE

Files:
- projects.html
- css/projects.css
- js/projects.js
- assets/projects/ (put your own spine and cover artwork here)

HOW TO ADD YOUR OWN BOOK ART LATER
1. Put your spine artwork in assets/projects/ (for example memory-merchant-spine.png).
2. Put your cover artwork in assets/projects/ (for example memory-merchant-cover.png).
3. Open js/projects.js and find the matching project object.
4. Set:
   spineImage: "assets/projects/memory-merchant-spine.png",
   coverImage: "assets/projects/memory-merchant-cover.png"

If spineImage or coverImage is left as an empty string, the page uses the colour and text fallback.
Recommended artwork: portrait orientation, PNG or JPG. Spine artwork should be designed as a narrow vertical image. Cover artwork can be portrait (roughly 3:4).

TO ADD ANOTHER PROJECT
Copy one project object in the projects array in js/projects.js, change its details, and add it before the closing ];.
You can adjust the book colour and height with color and height.

INTEGRATING WITH YOUR EXISTING PORTFOLIO
Copy projects.html into your website root. Copy the css and js folders' contents into your existing css and js folders (or update the paths if you keep these files in separate folders).
The page links back to index.html and to the future gallery.html / characters.html pages.
