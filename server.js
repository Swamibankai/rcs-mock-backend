const express = require('express');
const cors = require('cors');
const rbmApi = require('@google/rbm-businesscommunications');
const app = express();
const PORT = 5000;

const privatekey = require('./gbc-panamax-a-bankai-g-ksm5m92-a99058f68142.json');

rbmApi.initBusinessCommunucationsApi(privatekey);

app.use(cors({
  origin: 'https://swamibankai.github.io',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Mock database (for demonstration purposes)
const mockUsers = [
  { userId: 'swaminathan.arunachalam@panamaxil.com', password: 'Swami123@', token: 'mock-auth-token-123' },
];

// Login Endpoint
app.post('/api/login', (req, res) => {
  const { userId, password } = req.body;
  const user = mockUsers.find(u => u.userId === userId && u.password === password);

  if (user) {
    res.json({ success: true, token: user.token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Agent Information Endpoint
app.get('/api/agent-info', (req, res) => {
    rbmApi.getAgent('rcsmockagent', privatekey, (err, response) => {
        if (err) {
            res.status(500).json({ success: false, error: err });
        } else {
            res.json({ success: true, data: response });
        }
    });
});

// Create Agent Endpoint
app.post('/api/create-agent', (req, res) => {
    const agent = {
        displayName: 'rcsmockagent',
    };
    rbmApi.createAgent(agent, privatekey, (err, response) => {
        if (err) {
            res.status(500).json({ success: false, error: err });
        } else {
            res.json({ success: true, data: response });
        }
    });
});

// Send Message Endpoint
app.post('/api/send-message', (req, res) => {
    const { device, message } = req.body;
    if (device && message) {
        const messageData = {
            messageText: message,
        };
        rbmApi.sendMessage(messageData, device, privatekey, (err, response) => {
            if (err) {
                res.status(500).json({ success: false, error: err });
            } else {
                res.json({ success: true, data: response });
            }
        });
    } else {
        res.status(400).json({ success: false, message: 'Device and message are required' });
    }
});


// Generate API Key Endpoint
app.post('/api/generate-api-key', (req, res) => {
  const newKey = 'RCS-MOCK-KEY-' + Math.random().toString(36).substr(2, 16).toUpperCase();
  res.json({ success: true, apiKey: newKey });
});

// Deploy Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.post('/api/deploy', (req, res) => {
  console.log('Mock: Initiating deployment...');
  // Simulate a delay for deployment
  setTimeout(() => {
    const success = Math.random() > 0.2; // 80% chance of success
    if (success) {
      res.json({ success: true, message: 'Deployment successful!', status: 'Deployed', timestamp: new Date().toISOString() });
    } else {
      res.status(500).json({ success: false, message: 'Deployment failed.', status: 'Failed', timestamp: new Date().toISOString() });
    }
  }, 2000); // Simulate 2-second deployment time
});

// Verification Endpoint
app.post('/api/verify', (req, res) => {
    rbmApi.requestAgentVerification('rcsmockagent', privatekey, (err, response) => {
        if (err) {
            res.status(500).json({ success: false, error: err });
        } else {
            res.json({ success: true, data: response });
        }
    });
});

// Launch Endpoint
app.post('/api/launch', (req, res) => {
    rbmApi.requestAgentLaunch('rcsmockagent', privatekey, (err, response) => {
        if (err) {
            res.status(500).json({ success: false, error: err });
        } else {
            res.json({ success: true, data: response });
        }
    });
});

// Partner Account Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/partner-account', (req, res) => {
  console.log('Mock: Fetching partner account info...');
  res.json({
    success: true,
    data: {
      partnerId: 'mock-partner-id-456',
      associatedAgents: ['agent-alpha', 'agent-beta'],
      status: 'Active',
    },
  });
});

// Integrations Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/integrations', (req, res) => {
  console.log('Mock: Fetching integrations info...');
  res.json({
    success: true,
    data: {
      currentIntegrations: ['CRM-Integration', 'Analytics-Platform'],
      availableIntegrations: ['New-CRM', 'Marketing-Automation', 'Support-Desk'],
    },
  });
});

// Settings Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/settings', (req, res) => {
  console.log('Mock: Fetching settings info...');
  res.json({
    success: true,
    data: {
      language: 'English',
      timezone: 'UTC+5:30',
      notifications: 'Enabled',
    },
  });
});

// Brands Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/brands', (req, res) => {
  console.log('Mock: Fetching brands info...');
  res.json({
    success: true,
    data: {
      registeredBrands: ['Brand A', 'Brand B', 'Brand C'],
      pendingBrands: ['Brand D'],
    },
  });
});

// Users Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/users', (req, res) => {
  console.log('Mock: Fetching users info...');
  res.json({
    success: true,
    data: {
      totalUsers: 150,
      activeUsers: 120,
      userList: [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
      ],
    },
  });
});

// Test Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/test', (req, res) => {
  console.log('Mock: Fetching test info...');
  res.json({
    success: true,
    data: {
      lastTestRun: new Date().toLocaleString(),
      testResults: 'All tests passed',
      testCases: [
        { id: 1, name: 'Login Test', status: 'Passed' },
        { id: 2, name: 'Message Send Test', status: 'Passed' },
        { id: 3, name: 'API Key Generation Test', status: 'Passed' },
      ],
    },
  });
});

// Manage Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/manage', (req, res) => {
  console.log('Mock: Fetching manage info...');
  res.json({
    success: true,
    data: {
      agentStatus: 'Operational',
      lastUpdated: new Date().toLocaleString(),
      configurations: [
        { name: 'Webhook URL', value: 'https://mock-webhook.example.com/rcs' },
        { name: 'API Version', value: 'v1' },
      ],
    },
  });
});

// Analytics Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/analytics', (req, res) => {
  console.log('Mock: Fetching analytics info...');
  res.json({
    success: true,
    data: {
      totalMessagesSent: 123456,
      activeUsers: 7890,
      messageTrends: [
        { month: 'Jan', messages: 10000 },
        { month: 'Feb', messages: 12000 },
        { month: 'Mar', messages: 15000 },
      ],
    },
  });
});

// Agent History Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/agent-history', (req, res) => {
  console.log('Mock: Fetching agent history info...');
  res.json({
    success: true,
    data: {
      lastActivity: new Date().toLocaleString(),
      eventLog: [
        { id: 1, timestamp: new Date(Date.now() - 3600000).toLocaleString(), event: 'Agent created' },
        { id: 2, timestamp: new Date(Date.now() - 1800000).toLocaleString(), event: 'Configuration updated' },
        { id: 3, timestamp: new Date().toLocaleString(), event: 'Message sent' },
      ],
    },
  });
});

// Documentation Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/documentation', (req, res) => {
  console.log('Mock: Fetching documentation info...');
  res.json({
    success: true,
    data: {
      latestVersion: '1.0.0',
      lastUpdated: new Date().toLocaleDateString(),
      sections: [
        { title: 'API Reference', description: 'Detailed API specifications' },
        { title: 'Getting Started Guide', description: 'Step-by-step setup instructions' },
      ],
    },
  });
});

// Guides Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/guides', (req, res) => {
  console.log('Mock: Fetching guides info...');
  res.json({
    success: true,
    data: {
      numberOfGuides: 10,
      popularGuides: ['Quick Start Guide', 'Webhook Setup', 'Sending Rich Cards'],
      guideList: [
        { id: 1, title: 'Getting Started with RBM', category: 'Setup' },
        { id: 2, title: 'Implementing Rich Cards', category: 'Messaging' },
      ],
    },
  });
});

// Samples Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/samples', (req, res) => {
  console.log('Mock: Fetching samples info...');
  res.json({
    success: true,
    data: {
      numberOfSamples: 5,
      popularSamples: ['Echo Bot', 'Rich Card Carousel', 'Suggested Replies'],
      sampleList: [
        { id: 1, title: 'Echo Bot Example', language: 'Node.js' },
        { id: 2, title: 'Rich Card Demo', language: 'Python' },
      ],
    },
  });
});

// Reference Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/reference', (req, res) => {
  console.log('Mock: Fetching reference info...');
  res.json({
    success: true,
    data: {
      apiVersion: 'v2.0',
      lastUpdated: new Date().toLocaleDateString(),
      apiSections: [
        { name: 'Agents API', description: 'Endpoints for managing agents' },
        { name: 'Messages API', description: 'Endpoints for sending and receiving messages' },
      ],
    },
  });
});

// Support Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/support', (req, res) => {
  console.log('Mock: Fetching support info...');
  res.json({
    success: true,
    data: {
      supportEmail: 'support@mockrcs.com',
      supportPhone: '+1-800-MOCK-RCS',
      faqLink: 'https://mockrcs.com/faq',
    },
  });
});

// Terms of Service Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/terms-of-service', (req, res) => {
  console.log('Mock: Fetching terms of service info...');
  res.json({
    success: true,
    data: {
      lastUpdated: new Date().toLocaleDateString(),
      version: '1.0',
      content: 'These are the mock terms of service. By using this service, you agree to be bound by these terms.',
    },
  });
});

// Authentication Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/authentication', (req, res) => {
  console.log('Mock: Fetching authentication info...');
  res.json({
    success: true,
    data: {
      authenticationMethod: 'API Key / OAuth 2.0',
      lastSecurityAudit: new Date(Date.now() - 86400000 * 30).toLocaleDateString(), // 30 days ago
      apiKeysManaged: 5,
    },
  });
});

// Messaging Flow Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/messaging-flow', (req, res) => {
  console.log('Mock: Fetching messaging flow info...');
  res.json({
    success: true,
    data: {
      flowDiagram: 'Simplified diagram of message flow',
      keyStages: ['Message Send', 'Delivery', 'Read Receipt', 'Reply'],
      averageLatency: '150ms',
    },
  });
});

// Webhook Endpoint
app.post('/webhook', (req, res) => {
    console.log('Received webhook:', req.body);
    res.sendStatus(200);
});


// RBM API Interaction Flow Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/rbm-api-interaction-flow', (req, res) => {
  console.log('Mock: Fetching RBM API interaction flow info...');
  res.json({
    success: true,
    data: {
      flowDiagram: 'Detailed diagram of RBM API interaction',
      keyApiCalls: ['agent.create', 'message.send', 'user.get'],
      apiCallVolume: '1000 calls/min',
    },
  });
});

// RBM Architectural Message Flow Endpoint - This is a mock endpoint as there is no direct equivalent in the RBM API.
app.get('/api/rbm-architectural-message-flow', (req, res) => {
  console.log('Mock: Fetching RBM architectural message flow info...');
  res.json({
    success: true,
    data: {
      architectureDiagram: 'High-level RBM architecture diagram',
      keyComponents: ['Agent', 'RBM Platform', 'Carrier', 'User Device'],
      dataFlow: 'Message from agent -> RBM Platform -> Carrier -> User Device',
    },
  });
});

// MSISDN Validation Endpoint
app.post('/api/validate-msisdn', (req, res) => {
    const { msisdn } = req.body;
    if (msisdn) {
        rbmApi.getCapabilities(msisdn, privatekey, (err, response) => {
            if (err) {
                res.status(500).json({ success: false, error: err });
            } else {
                res.json({ success: true, data: response });
            }
        });
    } else {
        res.status(400).json({ success: false, message: 'MSISDN is required' });
    }
});

app.listen(PORT, () => {
  console.log(`Mock backend server running on http://localhost:${PORT}`);
});