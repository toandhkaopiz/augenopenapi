#!/usr/bin/env node

import { spawn } from 'child_process';
import { createProxyMiddleware } from 'http-proxy-middleware';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

// Cấu hình các mock servers
const mockServers = [
  {
    name: 'Food Delivery API',
    file: 'apis/food-delivery.en.yaml',
    port: 4011,
    pathPrefix: '/food-delivery'
  },
  {
    name: 'Storefront API',
    file: 'apis/storefront.en.yaml',
    port: 4012,
    pathPrefix: '/storefront'
  },
  {
    name: 'Social Media API',
    file: 'apis/social-media.en.yaml',
    port: 4013,
    pathPrefix: '/social-media'
  }
];

const MAIN_PORT = 4010;
const processes = [];

// Hàm để log với màu
function log(color, name, message) {
  const RESET = '\x1b[0m';
  console.log(`${color}[${name}]${RESET} ${message}`);
}

// Hàm để khởi động một Prism mock server
function startPrismServer(config) {
  return new Promise((resolve, reject) => {
    const filePath = join(rootDir, config.file);
    const colors = ['\x1b[36m', '\x1b[33m', '\x1b[35m'];
    const color = colors[mockServers.indexOf(config)] || '\x1b[0m';
    
    log(color, config.name, `Starting Prism on port ${config.port}...`);
    
    const process = spawn('npx', ['prism', 'mock', filePath, '-p', config.port.toString()], {
      cwd: rootDir,
      stdio: 'pipe',
      shell: true
    });

    let outputBuffer = '';

    process.stdout.on('data', (data) => {
      outputBuffer += data.toString();
      const lines = outputBuffer.split('\n');
      outputBuffer = lines.pop() || '';
      
      lines.forEach(line => {
        if (line.trim() && !line.includes('Mock server is listening')) {
          // Chỉ log các thông báo quan trọng
        }
      });
    });

    process.stderr.on('data', (data) => {
      const message = data.toString();
      if (message.includes('Mock server is listening')) {
        log(color, config.name, `✓ Ready at http://localhost:${config.port}`);
        resolve(process);
      }
    });

    process.on('error', (error) => {
      log(color, config.name, `Error: ${error.message}`);
      reject(error);
    });

    // Timeout để đợi server khởi động
    setTimeout(() => {
      if (!process.killed) {
        log(color, config.name, `✓ Server running at http://localhost:${config.port}`);
        resolve(process);
      }
    }, 3000);

    processes.push({ process, config, color });
  });
}

// Tạo Express app để làm proxy
function createProxyServer() {
  const app = express();

  // Tạo proxy middleware cho mỗi API
  mockServers.forEach(serverConfig => {
    app.use(
      serverConfig.pathPrefix,
      createProxyMiddleware({
        target: `http://localhost:${serverConfig.port}`,
        changeOrigin: true,
        pathRewrite: {
          [`^${serverConfig.pathPrefix}`]: '', // Remove path prefix khi forward
        },
        logLevel: 'silent',
        onProxyReq: (proxyReq, req, res) => {
          // Log request
          const color = mockServers.find(s => s.pathPrefix === serverConfig.pathPrefix) ? '\x1b[36m' : '\x1b[0m';
          log(color, 'Proxy', `${req.method} ${req.url} -> ${serverConfig.name}`);
        },
        onError: (err, req, res) => {
          console.error(`Proxy error for ${req.url}:`, err.message);
          res.status(502).json({ error: 'Proxy error', message: err.message });
        }
      })
    );
  });

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      servers: mockServers.map(s => ({
        name: s.name,
        pathPrefix: s.pathPrefix,
        port: s.port
      }))
    });
  });

  // Root endpoint
  app.get('/', (req, res) => {
    res.json({
      message: 'Unified Mock API Server',
      endpoints: mockServers.map(s => ({
        name: s.name,
        basePath: s.pathPrefix,
        example: `http://localhost:${MAIN_PORT}${s.pathPrefix}/`
      }))
    });
  });

  return app;
}

// Xử lý tín hiệu dừng
function cleanup() {
  console.log('\n\nShutting down all servers...');
  processes.forEach(({ process, config, color }) => {
    log(color, config.name, 'Stopping...');
    process.kill();
  });
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

// Khởi động tất cả servers
async function startAllServers() {
  console.log('🚀 Starting Unified Prism Mock Server...\n');
  
  try {
    // Khởi động tất cả Prism instances
    const promises = mockServers.map(config => startPrismServer(config));
    await Promise.all(promises);
    
    // Đợi một chút để đảm bảo tất cả servers đã sẵn sàng
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Khởi động proxy server
    const app = createProxyServer();
    const server = app.listen(MAIN_PORT, () => {
      console.log('\n✅ Unified Mock Server is running!\n');
      console.log(`Main server: http://localhost:${MAIN_PORT}\n`);
      console.log('Available APIs:');
      mockServers.forEach(config => {
        console.log(`  ${config.name}: http://localhost:${MAIN_PORT}${config.pathPrefix}`);
      });
      console.log('\nHealth check: http://localhost:4010/health');
      console.log('\nPress Ctrl+C to stop all servers.\n');
    });

    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`\n✗ Port ${MAIN_PORT} is already in use. Please stop the process using that port.\n`);
      } else {
        console.error('Server error:', error);
      }
      cleanup();
      process.exit(1);
    });

  } catch (error) {
    console.error('Failed to start mock servers:', error);
    cleanup();
    process.exit(1);
  }
}

startAllServers();

