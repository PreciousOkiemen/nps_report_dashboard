

# 📊 Integration Dashboard

This dashboard tracks the progress of an integration project using **Weighted Milestones**.

## 🛠 Local Development (Docker)

To ensure a consistent environment and avoid "Module Not Found" errors, we run the development server inside a Docker container.

### 1. Docker Permissions (Linux/WSL)

If you haven't already, add your user to the Docker group to avoid using `sudo`:

```bash
sudo usermod -aG docker $USER

```

*(You may need to restart your terminal for this to take effect.)*

### 2. Launch the Development Container

From your project root, run the following command to map your files and ports:

```bash
docker run -it --rm \
  -v $(pwd):/app \
  -w /app \
  -p 5173:5173 \
  node:20-alpine sh

```

### 3. Install & Start (Inside the Container)

Once inside the container, you'll see the `/app #` prompt, run these commands:

```bash

# Install dependencies (Required for Vite/Rollup)
npm install

# Start the dev server with network hosting
npm run dev -- --host

```

---

## 📈 Integration Milestones

The dashboard calculates progress based on the following **weighted logic**:


---

## 🚀 Deployment & Collaboration

### Overwriting the Repository

To replace the existing code on GitHub with this refactored version

```bash
# Run these in your WSL/Local terminal, NOT inside Docker
git init
git remote add origin https://github.com/PreciousOkiemen/nps_report_dashboard.git
git add .
git commit -m "Initial commit - overwrite repository with new dashboard project"
git branch -M main
git push -f origin main

```

### Hosting on Vercel

1. Sign up at [Vercel](https://vercel.com) using your GitHub account.
2. **Import** the `nps_report_dashboard` repository.
3. Add any keys from `.env.example` to the **Environment Variables** section.
4. Click **Deploy**.


---

