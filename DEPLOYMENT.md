## GrocerEase - Deployment Guide

### Backend Deployment on Render

1. **Push your backend code to GitHub**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial backend setup"
   git push origin main
   ```

2. **Create a new Web Service on Render**
   - Go to https://render.com
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: grocerease-backend
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **Add Environment Variables in Render Dashboard**
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://Anshu:Anshu8621@cluster0.larko.mongodb.net/GrocerEase?appName=Cluster0
   JWT_SECRET=your_secure_jwt_secret
   STRIPE_SECRET_KEY=your_stripe_key
   FRONTEND_URL=https://your-frontend-domain.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Your backend will be available at: `https://your-service-name.onrender.com`

### Frontend Deployment (Keep React.js)

1. **Using Vercel (Recommended for React)**
   ```bash
   npm install -g vercel
   cd frontend
   vercel
   ```

2. **Using Netlify**
   ```bash
   npm install -g netlify-cli
   cd frontend
   netlify deploy --prod --dir=build
   ```

3. **Add Environment Variable**
   - Create `.env` file in frontend root:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

### Update Frontend API Calls

In your React components, use:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000'
```

### Project Structure
```
GrocerEase-webapp/
├── backend/          (Deploy to Render)
│   ├── index.js
│   ├── package.json
│   ├── render.yaml
│   └── .env.example
├── frontend/         (Deploy to Vercel/Netlify)
│   ├── src/
│   ├── public/
│   └── package.json
└── admin/            (Optional - Admin Dashboard)
    ├── src/
    └── package.json
```
