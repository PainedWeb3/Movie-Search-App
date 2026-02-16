# Movie Search App

A single-page movie search application that uses the **OMDb API** to find movies by title.  
Results appear progressively with a smooth scroll animation (via Intersection Observer), and clicking "Read more" opens a detailed modal view with the full plot and additional info.

![Movie Search Demo](https://via.placeholder.com/800x450.png?text=Movie+Search+Screenshot)  
*(Replace this line with a real screenshot later – see instructions below)*

## Features

- Search for movies by title (real-time keyword search via OMDb API)
- Display movie poster, title, and release year in a responsive grid
- Progressive card appearance animation when scrolling (Intersection Observer)
- "Read more" button opens a Bootstrap modal with:
  - Full plot summary
  - Director, genre, runtime, rating, etc.
- Clean, mobile-friendly design using Bootstrap 5
- API key stored securely (not committed to Git)

## Technologies Used

- HTML5 / CSS3
- Vanilla JavaScript (ES6+ modules)
- Fetch API + async/await
- Intersection Observer API
- Bootstrap 5 (CDN)
- OMDb API[](http://www.omdbapi.com)

## Project Structure
## How to Run Locally

1. Clone or download the repository
2. Get your free OMDb API key:  
   → https://www.omdbapi.com/apikey.aspx  
   (1000 requests/day free tier)
3. Create file `js/apikey.js` with this content:

```js
export const API_KEY = "your_api_key_here";

Open index.html in a modern browser
(Best served via a local server to avoid CORS issues – see below)

Recommended: serve with a local server
Bash# Option 1 – with Python (most computers have it)
python -m http.server 8000

# Option 2 – with Node.js (if you have npm)
npx serve
Then open: http://localhost:8000
Deployment (GitHub Pages)

Make sure js/apikey.js is in .gitignore
Commit & push everything to GitHub
Go to repository → Settings → Pages
Set source: Deploy from a branch → main → / (root)
Wait 1–2 minutes → your app will be live at:
https://yourusername.github.io/movie-search/

Important: Anyone visiting your live demo will use your API key. For school projects this is usually acceptable, but be aware of the daily limit (1000 requests).
Screenshots (add your own)
You can take screenshots and add them like this:
Markdown![Search results](screenshots/search-results.png)
![Movie details modal](screenshots/modal-details.png)
Create a screenshots/ folder and commit the images.
Possible Improvements (Bonus Ideas)

Debounced live search (search while typing)
Pagination / "Load more" button
Error messages for invalid API key or network issues
Favorite/watchlist feature (localStorage)
Dark mode toggle
Poster fallback image when Poster = "N/A"

License
MIT License – feel free to use for learning/portfolio purposes.
Made with ❤️ for practicing async JavaScript, APIs, and modern browser features.
text### Quick tips before publishing

- Replace the placeholder image link with real screenshots
- Make sure `js/apikey.js` is **not** in your GitHub repo
- Test the live GitHub Pages version — sometimes CORS or mixed content can cause issues
- Add 1–2 nice screenshots (search screen + modal open)

Good luck with your project submission!  
If you want any section changed (shorter, more formal, French version, etc.), just tell me.