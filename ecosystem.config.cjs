module.exports = {
  apps: [
    {
      name: 'transitops-backend',
      script: 'src/server.js',
      cwd: '/home/user/webapp/backend',
      env: {
        NODE_ENV: 'development',
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
    },
    {
      name: 'transitops-frontend',
      script: 'npx',
      args: 'vite --host 0.0.0.0 --port 5173',
      cwd: '/home/user/webapp/frontend',
      env: {
        NODE_ENV: 'development',
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
    },
  ],
};
