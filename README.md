# DroneShow

### A little piece of magic, delivered through the sky.

An interactive digital surprise that turns a simple envelope into a cinematic experience — blending animation, photography, music, and personal messages into one unforgettable reveal.

<p align="center">
  <a href="https://drone-show-six.vercel.app/">
    <strong>✦ EXPERIENCE DRONESHOW ↗</strong>
  </a>
</p>

---

## ✦ The Idea

Some moments deserve more than a message.

**DroneShow** is a personalized web experience built around the art of surprise. What begins as a simple envelope gradually unfolds into an animated visual reveal, accompanied by background music and carefully timed messages.

It is designed to feel less like opening a website and more like opening a memory.

## ✧ The Experience

| Stage | Experience |
|:---|:---|
| **01 — The Envelope** | A minimal interactive envelope invites the recipient to begin. |
| **02 — The Reveal** | A cinematic transition sets the experience in motion. |
| **03 — The Formation** | A photograph transforms into a drone-inspired visual animation using HTML Canvas. |
| **04 — The Soundtrack** | Background music plays with looping playback and a smooth fade-in. |
| **05 — The Message** | Timed messages complete the personal experience. |

---

## ⚙ Technology

| Technology | Role |
|:---|:---|
| HTML5 | Application structure |
| CSS3 | Visual design, transitions and animations |
| JavaScript | Interaction and animation logic |
| HTML Canvas API | Image processing and drone-inspired effects |
| HTML Audio API | Background music and playback control |
| Node.js | Server-side runtime |
| Vercel | Hosting and serverless functions |
| Supabase Storage | Private media storage |

---

## ◈ System Architecture

DroneShow follows a lightweight serverless architecture. The frontend handles the experience, while Vercel API routes manage password verification, session validation, and secure media access.

```mermaid
flowchart TD
    A["Recipient"] --> B["Vercel Website"]
    B --> C["Password Screen"]
    C -->|"POST /api/unlock"| D["Password Verification"]
    D --> E["Signed Session Cookie"]
    E -->|"GET /api/assets"| F["Session Verification"]
    F --> G["Supabase Private Storage"]
    G --> H["Signed Photo URL"]
    G --> I["Signed Music URL"]
    H --> J["Cinematic Experience"]
    I --> J
```

### Authentication & Media Delivery

- Password verification is handled server-side through `/api/unlock`.
- Successful authentication creates a signed session cookie.
- `/api/assets` validates the session before granting media access.
- Photo and music files remain in a private Supabase Storage bucket.
- Time-limited signed URLs provide authorized access to the media.
- Sensitive credentials are stored as environment variables, never in frontend code or the Git repository.

**Privacy note:** Password protection restricts access to the experience, but cannot prevent an authorized browser from copying media it has received. Signed URLs limit their validity period; they do not guarantee permanent protection against copying.

---

## 📂 Project Structure

```text
DroneShow/
│
├── api/
│   ├── unlock.js          # Password verification & session creation
│   └── assets.js          # Authenticated media URL generation
│
├── index.html             # Main application interface
├── style.css              # Styling, transitions & animations
├── script.js              # Interactions & canvas animation
├── config.js              # Application configuration
│
├── package.json           # Dependencies & project metadata
├── package-lock.json
├── .gitignore
│
└── README.md
```

---

## 🚀 Run Locally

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
SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key
```

Keep this file private. Never commit it or expose the Supabase secret key in browser-side JavaScript.

### 4. Configure Supabase Storage

1. Create a bucket named `private-media`.
2. Keep the bucket private.
3. Upload the photograph as `photo.jpg`.
4. Upload the background music as `bg-music.mp3`.
5. Ensure both objects are stored directly inside the bucket and their paths match `api/assets.js`.

### 5. Start the local server

```bash
npx vercel dev
```

Open:

```text
http://localhost:3000
```

> **Note:** VS Code Live Server cannot execute Vercel serverless API routes. Use `vercel dev` to test authentication and private media delivery locally.

---

## ☁ Deployment

DroneShow is deployed using GitHub, Vercel, and Supabase.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables in Vercel Project Settings.
4. Create the private Supabase bucket and upload the media files.
5. Deploy the project and test the password-protected experience.

### Required Environment Variables

| Variable | Description |
|:---|:---|
| `ACCESS_PASSWORD` | Password required to enter the experience |
| `SESSION_SECRET` | Secret used to sign session cookies |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase secret key |

---

## 🔐 Security Considerations

- Private media is not stored in the public GitHub repository.
- Authentication and signed URL generation happen server-side.
- The Supabase secret key is never intended for client-side use.
- Session cookies are configured with `HttpOnly`, `Secure`, and `SameSite` attributes.
- Media access is controlled through expiring signed URLs.

---

## ✦ A Final Note

DroneShow started with a simple thought:

**What if a surprise could feel like a little moment of magic?**

A letter. A photograph. A soundtrack. A sky full of possibilities.

Built with code, designed with care, and made for one unforgettable moment.

---

<p align="center">
  <strong>DRONESHOW</strong><br/>
  <sub>Not just a webpage. A moment worth remembering.</sub>
</p>