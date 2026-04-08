const http = require('http');

const PORT = 8080;
const VERSION = 'v2';

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Hub - Canary 🚀</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Outfit:wght@300;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #9333EA;
            --secondary: #1E293B;
            --accent: #E11D48;
            --bg: #0F172A;
        }
        body {
            margin: 0;
            font-family: 'Inter', sans-serif;
            background: var(--bg);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            overflow: hidden;
        }
        .container {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 0 50px rgba(147, 51, 234, 0.2);
            text-align: center;
            max-width: 500px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transform: translateY(0);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .container:hover {
            transform: scale(1.02);
            box-shadow: 0 0 70px rgba(147, 51, 234, 0.4);
        }
        .version-badge {
            background: linear-gradient(135deg, #9333EA 0%, #E11D48 100%);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 99px;
            font-size: 0.8rem;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 2rem;
            display: inline-block;
            box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
        }
        h1 {
            font-family: 'Outfit', sans-serif;
            font-size: 2.5rem;
            margin: 1rem 0;
            background: linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        p {
            color: #94A3B8;
            line-height: 1.6;
            margin-bottom: 2rem;
        }
        .status-pulse {
            width: 12px;
            height: 12px;
            background: #E11D48;
            border-radius: 50%;
            display: inline-block;
            margin-right: 8px;
            animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(225, 29, 72, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(225, 29, 72, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(225, 29, 72, 0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="version-badge">New Feature Version 🚀</div>
        <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
            <span class="status-pulse"></span>
            <span style="font-weight: 600; color: #E11D48;">CANARY TESTING</span>
        </div>
        <h1>Application Hub v2</h1>
        <p>This is the experimental Canary branch. We've introduced a cutting-edge dark theme and performance micro-optimizations that we're validating with 10% of our user base.</p>
        <div style="font-size: 0.8rem; color: #475569;">Host: ${process.env.HOSTNAME || 'local-v2'}</div>
    </div>
</body>
</html>
`;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
});

server.listen(PORT, () => {
    console.log(`Application ${VERSION} is running on port ${PORT}`);
});
