require('dotenv').config();
const express = require('express');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 5000;

// In-memory storage (in production, use a database)
let adminSettings = {
  apiKey: '',
  aiProvider: 'openai',
  customAiInstructions: '',
  customApiConfig: {
    url: '',
    key: '',
    description: ''
  },
  username: 'admin',
  password: '$2b$10$kiKWNnn1luqUE7g4qrXoAuqsh.8q3b932c42a9rGp8oSHD6ibFUym', // password123
  theme: {
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6', 
    backgroundColor: '#F9FAFB',
    textColor: '#1F2937',
    layout: 'modern'
  },
  mailSettings: {
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPassword: '',
    fromEmail: ''
  },
  companyInfo: {
    name: '',
    logo: '',
    address: '',
    warehouseAddress: '',
    phone: '',
    email: '',
    website: '',
    description: ''
  }
};

let chatRequests = [];

// Rate limiting for AI chat
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: { error: 'Too many chat requests, please try again later.' }
});

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `logo_${timestamp}${ext}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve static files from React app with cache control
app.use(express.static(path.join(__dirname, 'client/build'), {
  setHeaders: (res, path) => {
    if (path.endsWith('.html') || path.endsWith('.js') || path.endsWith('.css')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }
  }
}));

// Middleware to verify admin token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// API routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend API is working!' });
});

// Admin login
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (username === adminSettings.username && await bcrypt.compare(password, adminSettings.password)) {
    const token = jwt.sign({ username }, 'your-secret-key', { expiresIn: '24h' });
    res.json({ token, message: 'Login successful' });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Get admin settings
app.get('/api/admin/settings', verifyToken, (req, res) => {
  res.json({
    aiProvider: adminSettings.aiProvider,
    hasApiKey: !!adminSettings.apiKey,
    customAiInstructions: adminSettings.customAiInstructions || '',
    customApiConfig: adminSettings.customApiConfig || {
      url: '',
      key: '',
      description: ''
    },
    theme: adminSettings.theme,
    mailSettings: {
      smtpHost: adminSettings.mailSettings.smtpHost,
      smtpPort: adminSettings.mailSettings.smtpPort,
      smtpUser: adminSettings.mailSettings.smtpUser,
      fromEmail: adminSettings.mailSettings.fromEmail,
      hasPassword: !!adminSettings.mailSettings.smtpPassword
    },
    companyInfo: adminSettings.companyInfo || {
      name: '',
      logo: '',
      address: '',
      phone: '',
      email: '',
      website: '',
      description: ''
    }
  });
});

// Update admin settings
app.post('/api/admin/settings', verifyToken, (req, res) => {
  const { apiKey, aiProvider, theme, mailSettings, customAiInstructions, companyInfo, customApiConfig } = req.body;
  
  if (apiKey) adminSettings.apiKey = apiKey;
  if (aiProvider) adminSettings.aiProvider = aiProvider;
  if (customAiInstructions !== undefined) adminSettings.customAiInstructions = customAiInstructions;
  if (customApiConfig) {
    adminSettings.customApiConfig = { ...adminSettings.customApiConfig, ...customApiConfig };
  }
  if (theme) adminSettings.theme = { ...adminSettings.theme, ...theme };
  if (mailSettings) {
    adminSettings.mailSettings = { ...adminSettings.mailSettings, ...mailSettings };
  }
  if (companyInfo) {
    adminSettings.companyInfo = { ...adminSettings.companyInfo, ...companyInfo };
  }
  
  res.json({ message: 'Settings updated successfully' });
});

// Upload logo endpoint
app.post('/api/admin/upload-logo', verifyToken, upload.single('logo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const logoUrl = `/uploads/${req.file.filename}`;
    
    // Update company info with new logo URL
    adminSettings.companyInfo = {
      ...adminSettings.companyInfo,
      logo: logoUrl
    };

    res.json({ 
      message: 'Logo uploaded successfully',
      logoUrl: logoUrl
    });
  } catch (error) {
    console.error('Logo upload error:', error);
    res.status(500).json({ error: 'Failed to upload logo' });
  }
});

// Get chat analytics
app.get('/api/admin/analytics', verifyToken, (req, res) => {
  const last24h = Date.now() - (24 * 60 * 60 * 1000);
  const recentRequests = chatRequests.filter(req => req.timestamp > last24h);
  
  res.json({
    totalRequests: chatRequests.length,
    last24h: recentRequests.length,
    currentProvider: adminSettings.aiProvider
  });
});

// Public endpoint to get current theme (no auth required)
app.get('/api/theme', (req, res) => {
  res.json({
    theme: adminSettings.theme || {
      primaryColor: '#3B82F6',
      secondaryColor: '#8B5CF6',
      backgroundColor: '#F9FAFB',
      textColor: '#1F2937',
      layout: 'modern'
    }
  });
});

// Public endpoint to get company information (no auth required)
app.get('/api/company', (req, res) => {
  res.json({
    companyInfo: adminSettings.companyInfo || {
      name: '',
      logo: '',
      address: '',
      phone: '',
      email: '',
      website: '',
      description: ''
    }
  });
});

// AI Chat endpoint
app.post('/api/chat', chatLimiter, async (req, res) => {
  const { message } = req.body;
  
  // Check if API is configured
  const isCustom = adminSettings.aiProvider === 'custom';
  const hasValidConfig = isCustom 
    ? (adminSettings.customApiConfig.url && adminSettings.customApiConfig.key)
    : !!adminSettings.apiKey;
  
  if (!hasValidConfig) {
    return res.status(400).json({ error: 'AI service not configured. Please contact admin.' });
  }
  
  // Log the request
  chatRequests.push({
    timestamp: Date.now(),
    message: message.substring(0, 100) + '...',
    provider: adminSettings.aiProvider
  });
  
  try {
    let response;
    
    // Prepare messages with custom instructions
    const messages = [];
    if (adminSettings.customAiInstructions && adminSettings.customAiInstructions.trim()) {
      messages.push({ role: 'system', content: adminSettings.customAiInstructions });
    }
    messages.push({ role: 'user', content: message });
    
    if (adminSettings.aiProvider === 'openai') {
      response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminSettings.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: messages,
          max_tokens: 150
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }
      
      res.json({ response: data.choices[0].message.content });
    } else if (adminSettings.aiProvider === 'anthropic') {
      response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': adminSettings.apiKey,
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-haiku-20240307',
          max_tokens: 150,
          messages: messages
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }
      
      res.json({ response: data.content[0].text });
    } else if (adminSettings.aiProvider === 'grok') {
      response = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminSettings.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'grok-beta',
          messages: messages,
          max_tokens: 150
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }
      
      res.json({ response: data.choices[0].message.content });
    } else if (adminSettings.aiProvider === 'deepseek') {
      response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminSettings.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: messages,
          max_tokens: 150
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }
      
      res.json({ response: data.choices[0].message.content });
    } else if (adminSettings.aiProvider === 'custom') {
      // Custom API endpoint
      response = await fetch(adminSettings.customApiConfig.url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminSettings.customApiConfig.key}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: messages,
          max_tokens: 150
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        return res.status(400).json({ error: data.error.message || data.error });
      }
      
      // Try to extract response from common API formats
      let responseText = '';
      if (data.choices && data.choices[0] && data.choices[0].message) {
        // OpenAI format
        responseText = data.choices[0].message.content;
      } else if (data.content && data.content[0] && data.content[0].text) {
        // Anthropic format
        responseText = data.content[0].text;
      } else if (data.response) {
        // Simple response format
        responseText = data.response;
      } else if (data.message) {
        // Alternative message format
        responseText = data.message;
      } else {
        // Fallback - try to use the whole response as text
        responseText = typeof data === 'string' ? data : JSON.stringify(data);
      }
      
      res.json({ response: responseText });
    } else {
      res.status(400).json({ error: 'Unsupported AI provider' });
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});