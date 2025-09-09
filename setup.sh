#!/bin/bash

# Initialize project and install dependencies
echo "Initializing Node.js project and installing dependencies..."
npm init -y
npm install express ejs dotenv
npm install -g create-react-app
create-react-app client
cd client && npm install axios react-router-dom
cd ..

# Update package.json scripts
echo "Updating package.json scripts..."
cat > package.json << EOL
{
  "name": "client-ecom-vibe",
  "version": "1.0.0",
  "description": "Standalone e-commerce web app for client",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "build": "cd client && npm run build"
  },
  "dependencies": {
    "axios": "^1.7.7",
    "dotenv": "^16.4.5",
    "ejs": "^3.1.10",
    "express": "^4.21.0",
    "react-router-dom": "^6.26.2"
  }
}
EOL

# Create .env file
echo "Creating .env file..."
cat > .env << EOL
PORT=3000
EOL

# Create Express server (server.js)
echo "Creating server.js..."
cat > server.js << EOL
require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'client/build')));

// API endpoint for client config
app.get('/api/config', (req, res) => {
  res.json({
    companyName: "Client's Company",
    history: "Founded in 2010, we are a leading seller of quality products on Amazon, eBay, and more.",
    mainAddress: "123 Prestige Ave, City, State 12345",
    warehouseAddress: "456 Industrial Rd, City, State 12345"
  });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));
EOL

# Create React frontend files
echo "Setting up React frontend..."
mkdir -p client/src/components

# Create App.js
cat > client/src/App.js << EOL
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './components/Home';
import History from './components/History';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-900 text-white p-4">
          <div className="container mx-auto flex justify-between">
            <Link to="/" className="text-2xl font-bold">Client's Company</Link>
            <div>
              <Link to="/" className="mx-2 hover:underline">Home</Link>
              <Link to="/history" className="mx-2 hover:underline">History</Link>
              <Link to="/contact" className="mx-2 hover:underline">Contact</Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
EOL

# Create App.css with Tailwind CSS
cat > client/src/App.css << EOL
@import url('https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css');
EOL

# Create Home component
cat > client/src/components/Home.js << EOL
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-6">
        Welcome to {config.companyName || 'Your Company'}
      </h1>
      <p className="text-lg text-gray-700 text-center">
        Discover our premium products sold on Amazon, eBay, Etsy, and more.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {/* Placeholder for product showcase */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 1</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 2</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold">Product 3</h3>
          <p className="text-gray-600">Coming soon...</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
EOL

# Create History component
cat > client/src/components/History.js << EOL
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function History() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Our History</h1>
      <p className="text-lg text-gray-700">
        {config.history || 'Our story began with a passion for quality and innovation...'}
      </p>
    </div>
  );
}

export default History;
EOL

# Create Contact component
cat > client/src/components/Contact.js << EOL
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Contact() {
  const [config, setConfig] = useState({});

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold">Main Office</h2>
          <p className="text-gray-700">{config.mainAddress || '123 Prestige Ave, City, State 12345'}</p>
          {/* Add Google Maps embed in production */}
        </div>
        <div>
          <h2 className="text-xl font-semibold">Warehouse</h2>
          <p className="text-gray-700">{config.warehouseAddress || '456 Industrial Rd, City, State 12345'}</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
EOL

# Build the React app
echo "Building React app..."
cd client && npm run build && cd ..

echo "Setup complete! Run 'npm start' to launch the app."
echo "To deploy to client server: ZIP the project (exclude node_modules), upload, run 'npm install', then 'npm start'."
EOL

# Make script executable
chmod +x setup.sh
```

**Your Action:** Create `setup.sh` in Replit, paste the above code, and save it. Then, in the console, run:

```
bash setup.sh
```

**Guide:** This script vibes hard—it sets up the project, installs dependencies, and creates all files with a professional structure. It’ll take a minute or two (Replit can be slow with `create-react-app`). Once it’s done, you’ll see “Setup complete!” in the console.

---

### Step 2: Test the App
**Guide:** The script built the app and React frontend. Let’s fire it up to see the vibe!

**Your Action:** In the Replit console, run:

```
npm start
```

**Guide:** Click the preview window (top-right in Replit) to see the app. You should see a sleek homepage with a blue nav bar, links to “Home,” “History,” and “Contact,” and placeholder content styled with Tailwind CSS. The History page shows the company story, and Contact shows the addresses. Looks prestigious, right? If not, let me know what’s off.

---

### Step 3: Customize for a Client
**Guide:** To make this app client-specific, edit the `/api/config` endpoint in `server.js`. For now, it’s hardcoded, but you can replace it with a JSON file or database for easy tweaks.

Create `config.json` in the root (optional, for easy client edits):
<xaiArtifact artifact_id="c0c7de2e-f267-4384-ba91-64d56d25cc46" artifact_version_id="58cb8dbd-b613-43d4-952e-d54e211bf48f" title="config.json" contentType="application/json">
{
  "companyName": "Client Awesome Co",
  "history": "Established in 2015, Client Awesome Co has been a trusted seller on Amazon and Etsy, delivering quality since day one.",
  "mainAddress": "789 Elite Blvd, City, State 67890",
  "warehouseAddress": "101 Storage Ln, City, State 67890"
}
```

Update `server.js` to use it:
<xaiArtifact artifact_id="58a58a7d-8e7d-4927-978c-612fe3cedd67" artifact_version_id="dfba0343-93f6-4942-b69e-179f6346b6da" title="server.js" contentType="text/javascript">
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'client/build')));

// API endpoint for client config
app.get('/api/config', (req, res) => {
  const config = JSON.parse(fs.readFileSync('config.json'));
  res.json(config);
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Your Action:** Add `config.json`, update `server.js`, and rerun `npm start`. Refresh the preview to see the updated company name and details.

---

### Step 4: Deploy to Client’s Hosting Server
**Guide:** Since this is standalone, you’ll deploy to each client’s server (e.g., VPS, HostGator, Bluehost). Here’s how to prep it:

1. **Build the App**: In Replit console, run:
   ```
   npm run build
   ```
   This creates the `client/build` folder with the production-ready frontend.

2. **Export the Project**:
   - In Replit, click the three dots next to “Files” and select “Download as ZIP.”
   - Exclude `node_modules` and `.replit` in the ZIP to reduce size.

3. **Deploy to Client Server**:
   - Upload the ZIP to the client’s server (via FTP or SSH).
   - On the server, run:
     ```
     npm install
     npm run build
     npm start
     ```
   - Install Node.js on the server if not already present (most hosts support it).
   - Use PM2 (`npm install -g pm2; pm2 start server.js`) for production running.
   - Configure the server’s domain (e.g., clientawesomeco.com) and reverse proxy (e.g., Nginx) to point to `PORT` (default 3000).

**Your Action:** Try the build step in Replit to confirm it works. Test the ZIP download locally if you want.

---

### Step 5: Extend the Vibe
**Guide:** This app’s got the core vibe: a clean homepage, history, and contact pages with addresses. To level it up for clients:
- **Marketplace Integration**: Add the `amazon-sp-api` package for product syncing (needs client’s API keys).
- **Google Maps**: Embed maps in `Contact.js` using an iframe or Google Maps API.
- **Customization Dashboard**: Add a `/dashboard` route for clients to update `config.json` via a form.
- **SEO and Prestige**: Use `react-helmet` for meta tags and add animations with `framer-motion`.

If you want code for any of these, just say the word! For now, the script gives you a solid base to fork for each client.

**Your Action:** Run `bash setup.sh` if you haven’t yet. If you hit errors (e.g., Replit timeouts or package issues), paste them here, and I’ll debug. Want to add a specific feature like a product carousel or maps now? Let me know the vibe you’re going for!

---

**Notes**:
- The script assumes Replit’s Node.js environment. If Replit’s slow, you can run this locally with Node.js installed.
- For client-specific apps, duplicate the Repl (Replit’s “Fork” button) and edit `config.json` for each client.
- For production, secure the app with HTTPS (use Let’s Encrypt on client servers) and add auth for any admin features.

This script makes Replit feel like it’s coding the app for you—just one command, and the vibe’s ready to ship! What’s next?