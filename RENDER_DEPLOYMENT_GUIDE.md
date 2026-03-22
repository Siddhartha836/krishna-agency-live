# 🌍 Final Step: Deploying Your Site to the Internet using Render.com

To launch your fully-featured E-Commerce website to the whole world, follow these exact steps. It's 100% free and very straightforward.

## Step 1: Push your code to GitHub
Before taking it live, your files must be stored on GitHub securely in the cloud.
1. Create an account at [GitHub](https://github.com/) if you haven't.
2. In the top right corner, click the **+ (Plus Icon)** -> **New Repository**.
3. Name it `krishna-agency-live` (or similar) and choose **Private** or **Public**.
4. Open your terminal in the main `krishna - Copy` folder, and type these commands exactly to push all your local code up:
    ```bash
    git init
    git add .
    git commit -m "Final Version 2.0 Ready for Deployment"
    git branch -M main
    git remote add origin https://github.com/YOUR_GITHUB_USERNAME/krishna-agency-live.git
    git push -u origin main
    ```

## Step 2: Link GitHub to Render
Render is the service that will host your site entirely for free!
1. Go to [Render.com](https://render.com/) and click **Sign In Using GitHub**.
2. Click the big **NEW +** button at the top and select **Web Service**.
3. It will ask to connect to your GitHub repository `krishna-agency-live`. Select it.

## Step 3: Configure the Web Service
Render will automatically analyze your code and fill most settings out, but double check they look like this:
* **Name**: `krishna-agency-live`
* **Region**: Choose whatever is closest to you (e.g. `Frankfurt` or `Singapore`).
* **Branch**: `main`
* **Runtime**: `Node`
* **Build Command**: `npm run build` *(I prepared this script for you instantly in the package.json root!)*
* **Start Command**: `npm start` *(This boots up the new tethered backend you just installed!)*

## Step 4: Adding Secure Environment Variables
Render needs the secret passwords from your `.env` file since they aren't uploaded to GitHub (for security!).
1. Scroll down the Render page to **Environment Variables** -> **Add Environment Variable**.
2. Add your database, tokens, and payment secrets exactly as they exist in your local `server/.env` file:
    * **MONGO_URI** = `YOUR MONGODB ATLAS LINK HERE`
    * **JWT_SECRET** = `your_secret_password_phrase`
    * **RAZORPAY_KEY_ID** = `your_razorpay_key`
    * **RAZORPAY_KEY_SECRET** = `your_razorpay_secret`
3. Hit the **Create Web Service** button at the very bottom!

### You're Done! 🎉
Render will automatically install the server, install the client, build the optimized frontend UI, and open up the portal! 
In about 2–3 minutes, it will generate a live green `https://krishna-...render.com` link at the top of your screen that anyone in the world can visit!
