Campus Skills Hub - Final Website (M4)
Team: Anonymous, Section 3
BIT381 Web Development, Fall 2026-2027, Dr. Hebah Alquran
Yarmouk University

Team
  Ahmad Sami Ali Bani Hamad (2025903062) - Team Leader
  Yazan Maher Abdullah Al-Daraiseh (2023901118)
  Yassin Mohammed Yassin Shaloul (2023902087)
  Fahd Faeq Fawzi Dahamsheh (2025902042)


HOW TO OPEN
  1. Extract the ZIP file. Keep all files and folders together.
  2. Open index.html in a browser (Chrome, Firefox or Edge).
     Double-clicking the file is enough. No server, installation
     or internet connection is needed.
  3. JavaScript must be turned on in the browser.

  Main journey to follow:
  Home (index.html) -> Find a provider -> Browse (browse.html)
  -> View a profile (details.html?id=3) -> Request a session
  (request.html?id=3) -> confirmation.


FILES
  index.html      Home: introduction, categories, three best-rated
                  providers
  browse.html     Browse: filters, search, Smart Match score
  details.html    Details: profile of the provider in the link
                  (details.html?id=3)
  request.html    Request: booking form, live cost estimate,
                  validation, Integrity Guard, confirmation
  about.html      About: Skill Credits, service types, integrity
                  policy, FAQ
  contact.html    Contact / Become a Provider form

  css/style.css   One stylesheet shared by all pages
  js/data.js      Synthetic data: 14 providers, days, time slots
  js/main.js      Shared code: mobile menu, card builder, saved
                  providers, form message helpers
  js/home.js      Home page: featured providers
  js/browse.js    Browse page: filters and Smart Match
  js/details.js   Details page: profile from the id in the link
  js/request.js   Request page: estimate, validation, confirmation
  js/contact.js   Contact page: validation and success message
  images/         Logo, hero illustration, 14 avatars, 5 category
                  icons (all SVG)
  CHANGELOG.txt   Revision history
  README.txt      This file


QUICK CHECKS
  Smart Match   On Browse type "calculus 2", choose Evening and
                In person, budget 4, and tick "Partial matches too".
                Omar Khalil is first with 100% Match.
  Validation    On request.html?id=3 press "Send request" with the
                form empty: a message appears under each field.
  Booked time   Choose a Tuesday and 17:00: the time is rejected
                and free times are suggested.
  Integrity     Write "do my assignment" in the learning goal: the
                request is stopped and the policy is shown.
  Cost          4 sessions of 60 minutes with a Study Circle of 3:
                16.00 JOD, 14.40 JOD after discount, 4.80 JOD each.
  Phone         Make the window narrower than 768 px: the links
                move behind a Menu button. Escape closes it.
  Keyboard      Press Tab on any page: the first stop is "Skip to
                main content" and every stop shows an outline.


KNOWN LIMITATIONS
  - This is a simulation. Bookings, messages, payments and credits
    are not sent or stored anywhere. A confirmation disappears when
    the page is reloaded.
  - Booked times are fixed weekly slots in js/data.js. A new request
    does not add a booked time.
  - Saved providers use the browser's localStorage, so they stay on
    one browser only. If storage is blocked the Save button still
    works until the page is reloaded.
  - The university email check accepts addresses ending in .edu.jo.
  - Tested in Google Chrome only. Microsoft Edge uses the same
    browser engine but was not tested. Firefox and Safari were
    not tested.


DATA AND ASSETS
  - All providers, prices, reviews, bookings and contact details
    are fictional. No real personal data is used.
  - All images are original SVG files made for this project. No
    photos of real people and no third-party images are used.
  - No external fonts, libraries or frameworks are used.
