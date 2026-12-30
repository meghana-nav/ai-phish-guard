# AI PhishGuard deployment

This repository contains:
- `frontend/`: Next.js application
- `backend/`: Flask API and trained Random Forest model

## 1. Deploy the Flask API on Render
1. Push this repository to GitHub.
2. In Render, create a **New Web Service** and connect the repository.
3. Set **Root Directory** to `backend`.
4. Set **Runtime** to Python.
5. Set **Build Command** to `pip install -r requirements.txt`.
6. Set **Start Command** to `gunicorn app:app`.
7. Deploy. Test the service root URL; it should return JSON saying the API is running.

## 2. Deploy the Next.js frontend on Vercel
1. In Vercel, import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Add an environment variable:
   `NEXT_PUBLIC_API_URL` = the Render service URL, without a trailing slash.
4. Deploy the frontend.

## 3. Set backend CORS
After Vercel gives you the production URL, set the Render environment variable:
`FRONTEND_ORIGIN` = the exact Vercel URL (for example `https://your-app.vercel.app`)
Then redeploy/restart the Render service.

## Notes
- Do not upload `venv/`, `node_modules/`, `.next/`, or `.git/` to the deployment repository.
- The frontend uses `NEXT_PUBLIC_API_URL` for the API address. For local development it falls back to `http://127.0.0.1:5000`.
- The backend loads `model/phishing_model.pkl` relative to `backend/app.py`.
- Test the deployed scanner with a few URLs. A model prediction is experimental and is not a guarantee that a website is safe.
