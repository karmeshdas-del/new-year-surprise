# New Year Surprise Website

A romantic, mobile-friendly New Year surprise website made with plain HTML, CSS and JavaScript. It works on GitHub Pages and needs no backend.

## 1. Personalize it
Open `script.js` and edit the `SETTINGS` values:
- `herName`: the name shown on the opening screen
- `yourName`: your name/signature
- `note`: your personal note
- `promise`: the promise shown inside the envelope
- `finalMessage`: the closing message

## 2. Add your photos
Replace the sample photo files in `assets/photos/` with your own images. Keep these exact filenames:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`

You can use fewer photos by editing the photo cards in `index.html`. Only use photos you have permission to share.

## 3. Add music (optional)
Add an MP3 you have permission to use at `assets/music/song.mp3`. The browser will only start it after the visitor taps the opening button because mobile browsers block automatic audio playback.

## 4. Publish using GitHub Pages
1. Sign in at https://github.com
2. Tap **New repository**.
3. Name it `new-year-surprise`.
4. Choose **Public**, then tap **Create repository**.
5. Upload all files and folders from this project. Make sure `index.html` is at the repository's top level, not inside another folder.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then **Save**.
9. Wait a minute or two. GitHub will show your website URL in the Pages section.

## Project files
- `index.html` — page structure and all messages
- `style.css` — colours, layout and animations
- `script.js` — personalization, transitions, music and star effects
- `assets/photos/` — your photos
- `assets/music/` — optional background music

## Note
The website is a static surprise page. Anyone with its public URL can view it, so do not upload private or sensitive photos.
