# Soundcloud Bulk Edit

Remove Soundcloud likes in bulk that come from imports from other apps like Spotify.

## ✨ Features

- **Secure Authentication**: Login with your SoundCloud account via OAuth2 PKCE.
- **View All Likes**: Efficiently loads and displays all your liked tracks.
- **Advanced Selection**: Multi-select tracks using Shift-click and Ctrl/Cmd-click.
- **Bulk Actions**: Unlike multiple selected tracks at once with a confirmation step.
- **Clean UI**: A minimal, responsive interface built with Tailwind CSS.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Linting/Formatting**: ESLint & Prettier

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- A SoundCloud application (for Client ID and Secret), If you don't have one, apply for one, they are generous.

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/soundcloud-bulk-edit.git
    cd soundcloud-bulk-edit
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your SoundCloud application credentials.

    ```env
    SOUNDCLOUD_CLIENT_ID=YOUR_CLIENT_ID
    SOUNDCLOUD_CLIENT_SECRET=YOUR_CLIENT_SECRET
    SOUNDCLOUD_REDIRECT_URI=http://localhost:3000/api/auth/soundcloud/callback
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
