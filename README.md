# Personal Postcard Archive
This is a static postcard gallery inspired by the games card layout and detail drawer interaction.
# Contents
·	index.html — home page and gallery shell

·	style.css — dark theme styling, card hover behavior, and 3D postcard flip

·	script.js — postcard data and detail rendering

·	assets/postcards/ — front and back postcard artwork
# Local preview
Open index.html directly in a browser, or run:
cd /home/soumya/Coding/personal_archive_website
python3 -m http.server 8000

Then visit:
http://localhost:8000/

# Adding a new postcard
1.	Place the front and back images in assets/postcards/.
2.	Update the postcards array in script.js.
3.	Use this structure:
{
  id: "postcard-004",
  title: "Postcard title",
  recipient: "Recipient name",
  date: "Month 2026",
  description: "Short summary.",
  status: "Delivered",
  front: "assets/postcards/postcard-004-front.svg",
  back: "assets/postcards/postcard-004-back.svg"
}

# Privacy note
Do not publish private addresses, phone numbers, emails, or other sensitive identifiers in public files.
