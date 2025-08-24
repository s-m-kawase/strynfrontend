# Stryn Frontend

This is the frontend for the Stryn project, built with Vue.js and Quasar (`quasar@2.14.4`, `@quasar/app-vite@1.7.3`). It provides the user interface for the Stryn application, hosted on Netlify at `https://strynmenu.netlify.app`. The frontend connects to a Django backend on Railway at `https://web-production-ce358.up.railway.app` for API requests. A custom domain (`www.strynmenu.com.br`) can be configured for production.

## Prerequisites

- **Node.js**: Version 16.x or higher (`node16` targeted in `quasar.config.js`).
- **npm**: For dependency management (preferred over `yarn` for consistency).
- **Git**: For cloning the repository.
- **Netlify CLI** (optional): For local deployment testing (`npm install -g netlify-cli`).
- **Access to Netlify**: For deploying the frontend.
- **Access to Railway**: For backend CORS configuration.
- **Domain Registrar Access**: For managing `www.strynmenu.com.br` DNS settings (optional).

## Setup Instructions

### 1. Clone the Repository
Clone the frontend repository to your local machine:

```bash
git clone git@github.com:s-m-kawase/stryn-front-end.git
cd Stryn/stryn-front-end
```

### 2. Clone the Backend
The frontend requires the Stryn backend. Clone and set it up as per its documentation:

```bash
git clone git@github.com:s-m-kawase/stryn-back-end.git
```

Follow the backend’s `README.md` to configure and run it (e.g., at `https://web-production-ce358.up.railway.app` or `http://localhost:8000/api/` locally).

### 3. Install Dependencies
Install the frontend dependencies:

```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the `stryn-front-end` directory for local development:

```bash
VUE_APP_API_URL=
VUE_APP_STRIPE_PUBLIC_KEY=
```

Ensure `.env` is in `.gitignore` to prevent committing sensitive data (already included).

### 5. Run the Development Server
Start the development server:

```bash
npm run dev
```

- Access the app at `http://localhost:9000`.
- Verify:
  - Navigation (e.g., `/login`, `/admin`).
  - API calls to `https://web-production-ce358.up.railway.app` (Chrome DevTools: Cmd+Option+I > Network tab, check for status 200).
  - Stripe payments (test card: `4242 4242 4242 4242`).

### 6. Build the Project
Build for production to ensure no errors:

```bash
npm run build
```

- Check the `dist/spa` folder for built files.
- If build warnings occur (e.g., Sass or peer dependency issues), see **Troubleshooting Build Warnings**.

### 7. Deploy to Netlify

#### Configure Netlify
1. **Login to Netlify**: Go to [Netlify](https://app.netlify.com) and log in.
2. **Create a New Site**:
   - Go to **Sites > Add new site > Import an existing project**.
   - Connect your GitHub repository (`TimeNovaData/Stryn`).
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist/spa`
     - Environment variables: copy from .env

#### NEXT STEPS --- Add Custom Domain (Optional)
To use `www.strynmenu.com.br`:
1. **Add Domain**:
   - Go to **Site settings > Domain management > Add custom domain**.
   - Enter `www.strynmenu.com.br` and verify ownership.
2. **Update DNS**:
   - In your domain registrar (e.g., Registro.br), add a CNAME record:
     ```
     Host: www
     Value: strynmenu.netlify.app
     TTL: 3600
     ```
   - For `strynmenu.com.br` to redirect to `www.strynmenu.com.br`, add a redirect in Netlify (**Domain management > Redirects**):
     ```
     from: strynmenu.com.br
     to: www.strynmenu.com.br
     status: 301
     ```
3. **Enable HTTPS**: Netlify provisions an SSL certificate via Let’s Encrypt. Check **Domain management > HTTPS** after DNS propagation (up to 24 hours).

#### Deploy
- Trigger a deployment: **Deploys > Clear cache and deploy site**.
- Test at `https://strynmenu.netlify.app/login?redirect=/admin` (or `https://www.strynmenu.com.br/login?redirect=/admin` after domain setup).

### 8. Configure Backend CORS
The backend must allow requests from the frontend domain. In Railway:

1. Go to **Settings > Environment Variables**.
2. Set:
   ```
   DOMAIN_FRONT=https://strynmenu.netlify.app
   ```
   - If using the custom domain, update to:
     ```
     DOMAIN_FRONT=https://www.strynmenu.com.br
     ```
   - During transition, include both:
     ```
     DOMAIN_FRONT=https://strynmenu.netlify.app,https://www.strynmenu.com.br
     ```
3. Redeploy: **Deployments > Redeploy**.
4. Verify by accessing `https://web-production-ce358.up.railway.app/api/schema/`.

### 9. Troubleshooting Build Warnings

The build may produce warnings. Address them as follows:

#### Sass Division Deprecations
Fix deprecations in `src/css/quasar/core/flex.sass` and `src/css/quasar/components/QSkeleton.sass`:
```bash
npm install -g sass-migrator
sass-migrator division src/css/quasar/core/flex.sass
sass-migrator division src/css/quasar/components/QSkeleton.sass
git add src/css/quasar/core/flex.sass src/css/quasar/components/QSkeleton.sass
git commit -m "Fixes Sass division deprecations in flex.sass and QSkeleton.sass"
git push origin main
```

#### Sass Legacy JS API Warnings
Update Sass to the modern API:
```bash
npm install sass@latest
git add package.json package-lock.json
git commit -m "Updates sass to latest to address legacy-js-api warnings"
git push origin main
```

#### Peer Dependency Conflict
Resolve conflict between `@quasar/vite-plugin@1.10.0` and `quasar@2.14.4`:
- Add to `package.json`:
  ```json
  "overrides": {
    "@quasar/vite-plugin": "1.7.0"
  }
  ```
- Install and commit:
  ```bash
  npm install
  git add package.json package-lock.json
  git commit -m "Pins @quasar/vite-plugin to 1.7.0 to resolve peer dependency conflict"
  git push origin main
  ```

#### Eval Warning
Update `apexcharts`:
```bash
npm install apexcharts@latest
git add package.json package-lock.json
git commit -m "Updates apexcharts to latest to address eval warning"
git push origin main
```

#### Chunk Size Warning
The `quasar.config.js` includes `rollupOptions` to reduce chunk sizes (e.g., `index.js` at 2005.29 KB). Verify during `npm run build`.

### 10. Testing

#### Local Testing
- Run `npm run dev` and access `http://localhost:9000`.
- Check API calls in Chrome DevTools (Cmd+Option+I > Network) for status 200 to `https://web-production-ce358.up.railway.app`.
- Test Stripe payments (test card: `4242 4242 4242 4242`).

#### Production Testing
- Access `https://strynmenu.netlify.app/login?redirect=/admin` (or `https://www.strynmenu.com.br/login?redirect=/admin` after domain setup).
- Verify API calls, navigation, and Stripe payments.

### 11. Troubleshooting

- **CORS Errors**: Ensure `DOMAIN_FRONT` in Railway includes `https://strynmenu.netlify.app` (or `https://www.strynmenu.com.br` after domain setup).
- **API Errors**: Check Railway logs or `https://web-production-ce358.up.railway.app/api/schema/`.
- **Build Failures**: Share logs from `npm run build` or Netlify.
- **Stripe Issues**: Use the test key locally (`pk_test_...`) and live key in production (`pk_live_...`).