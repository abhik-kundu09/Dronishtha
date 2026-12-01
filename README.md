#  DroneShow

### A little piece of magic, delivered through the sky.

DroneShow is an interactive, personalized digital experience that transforms a simple envelope into a cinematic surprise. Open the letter, watch a photograph come to life through a drone-inspired animation, and let the music and carefully timed messages tell the rest of the story.

Built to make a moment feel a little more unforgettable.

---

## ✨ The Experience

DroneShow is designed around a simple idea: **the best surprises should feel like an experience, not just a webpage.**

The experience unfolds in stages:

1. **The Envelope** — A minimal, interactive envelope invites the recipient to open their surprise.
2. **The Reveal** — An animated transition begins, turning the experience into something unexpected.
3. **The Drone Effect** — A photograph is transformed into a canvas-based visual animation inspired by a drone formation.
4. **The Music** — Background music accompanies the visual reveal, with looping playback and a smooth fade-in.
5. **The Message** — Timed messages appear to make the experience more personal.

## 🎬 Preview

> Add your screenshots or a short GIF here.

<!-- Replace the placeholder below with your actual preview image -->
<!-- ![DroneShow Preview](assets/preview.gif) -->

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling, animations and transitions |
| JavaScript | Interaction and animation logic |
| HTML Canvas API | Image processing and visual effects |
| Web Audio / HTML Audio | Background music playback |
| Vercel | Hosting and serverless API deployment |
| Supabase Storage | Private photo and music storage |

## 🏗️ Architecture

DroneShow uses a lightweight frontend with serverless authentication and private media delivery.

```text
                    Recipient
                        |
                        v
                 Vercel Website
                        |
                        v
                 Password Screen
                        |
                        v
                 POST /api/unlock
                        |
                        v
                Session Verification
                        |
                        v
                 GET /api/assets
                        |
                        v
              Verify Session Cookie
                        |
                        v
               Supabase Private Bucket
                   /          \
                  v            v
              Photo URL     Music URL
                  \            /
                   v          v
                 Cinematic Experience
```

### Privacy & Access Control

- Password-protected website access.
- Password verification through a serverless API.
- Session authentication using a signed cookie.
- Private Supabase Storage bucket for media files.
- Time-limited signed URLs for photo and music delivery.
- Sensitive environment variables kept outside the frontend and Git repository.

**Note:** Password protection restricts access to the experience, but media delivered to an authorized browser can still be copied. Signed URLs are time-limited, not permanent protection against copying.

## 📁 Project Structure

```text
DroneShow/
│
├── api/
│   ├── unlock.js           # Password verification and session creation
│   └── assets.js           # Authenticated media URL generation
│
├── index.html              # Main application interface
├── style.css               # Visual design and animations
├── script.js               # Interactions and drone animation
├── config.js               # Application configuration
│
├── package.json            # Dependencies and project metadata
├── package-lock.json
├── .gitignore
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js and npm
- A Vercel account
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/abhik-kundu09/Dronishtha.git
cd Dronishtha
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
ACCESS_PASSWORD=your_access_password
SESSION_SECRET=your_long_random_secret
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

Never commit `.env.local` or expose the Supabase service-role key in frontend JavaScript.

### 4. Configure Supabase Storage

1. Create a private bucket named `private-media`.
2. Upload your photograph and background music.
3. Ensure the object paths match those referenced by `api/assets.js`.
4. Keep the bucket private.

### 5. Run locally

Use the Vercel development server to test serverless API routes:

```bash
npx vercel dev
```

Open:

```text
http://localhost:3000
```

> VS Code Live Server alone cannot execute the Vercel API routes.

---

## 🚀 Deployment

DroneShow can be deployed using GitHub and Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure