# Homework 2 — Student List (Node.js + MongoDB)

A simple full-stack student list project:
- REST API: Node.js + Express + MongoDB (Mongoose)
- Front end: HTML, CSS, JavaScript `fetch()`
- Deployment guide: AWS EC2 (API) + S3 static website hosting (front end)

## 1. Requirements
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Git and GitHub account

## 2. Run the API locally

```bash
cd api
npm install
cp .env.example .env
```

Edit `api/.env` and set your MongoDB connection string and a frontend origin.

```bash
npm run dev
```

API runs at `http://localhost:5000`. Test:
- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/students`

## 3. Run the front end locally

Open `frontend/index.html` in your browser. The default API URL is
`http://localhost:5000`. If needed, change `API_BASE_URL` near the top of
`frontend/app.js`.

## 4. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Example JSON for `POST /api/students`:

```json
{
  "name": "Dara",
  "email": "dara@example.com",
  "course": "Web Development"
}
```

## 5. Push to GitHub

Create a new empty GitHub repository, then from this project folder run:

```bash
git init
git add .
git commit -m "Complete homework 2 student list"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the URL with your own GitHub repository URL. Do not commit `.env`.

## 6. Deploy API to AWS EC2

1. Create an EC2 Ubuntu instance.
2. In its Security Group, allow inbound TCP `22` from your IP and TCP `5000`
   from the internet for this simple class project. For a real app, put the API
   behind HTTPS/reverse proxy and restrict access.
3. SSH into the instance and install Node.js 18+ and Git.
4. Clone your GitHub repository and enter the `api` folder.
5. Run `npm install`.
6. Create `.env` on the server using `.env.example` as a template. Set:
   - `MONGODB_URI` to your MongoDB Atlas connection string
   - `PORT=5000`
   - `CLIENT_ORIGIN` to your deployed front-end URL
7. Start the API:

```bash
npm start
```

For a class demo, keep the process running in the SSH session. For a more
reliable process, install PM2 (`npm install -g pm2`) and run:

```bash
pm2 start server.js --name student-api
pm2 save
```

Your API URL will be `http://YOUR-EC2-PUBLIC-IP:5000`.

In MongoDB Atlas, add the EC2 server's outbound IP to Network Access. For a
temporary classroom test only, Atlas also allows `0.0.0.0/0`; remove this after
testing and use a restricted IP list for better security.

## 7. Deploy front end to AWS S3

1. In AWS S3, create a bucket with a globally unique name.
2. Upload all files from `frontend/` into the bucket.
3. In bucket Properties, enable Static website hosting and set
   `index.html` as the index document.
4. Configure the bucket policy / public access only as required by the S3
   static website tutorial for your class. Never put secrets in front-end files.
5. Edit `frontend/app.js` and set `API_BASE_URL` to your EC2 API URL, e.g.
   `http://YOUR-EC2-PUBLIC-IP:5000`.
6. Re-upload the updated `app.js`.
7. Set the API's `CLIENT_ORIGIN` to the S3 website URL and restart the API.

Note: S3 website hosting is HTTP. For HTTPS, use CloudFront in front of S3 and
use HTTPS for the API too. A browser may block calls from an HTTPS front end to
an HTTP API (mixed content), so use HTTPS for both in a production deployment.

## 8. Submission checklist

- [ ] GitHub repository URL
- [ ] Deployed API URL (test `/api/health`)
- [ ] Deployed front-end URL
- [ ] Confirm student list loads and add/delete works
- [ ] Ensure `.env` and database passwords are NOT committed

## Important
This is a learning starter project. Add your own name/class details and deploy
it using your AWS account. The ZIP does not contain AWS credentials, MongoDB
credentials, or already-deployed public URLs.
