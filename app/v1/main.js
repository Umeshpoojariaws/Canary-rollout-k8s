const http = require('http');

const PORT = 8080;
const VERSION = 'v1';

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Hub - Stable</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Outfit:wght@300;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #4F46E5;
            --secondary: #1E293B;
            --accent: #0EA5E9;
            --bg: #F8FAFC;
        }
        body {
            margin: 0;
            font-family: 'Inter', sans-serif;
            background: var(--bg);
            color: var(--secondary);
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            overflow: hidden;
        }
        .container {
            background: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
            text-align: center;
            max-width: 500px;
            transform: translateY(0);
            transition: transform 0.3s ease;
        }
        .container:hover {
            transform: translateY(-5px);
        }
        .version-badge {
            background: var(--primary);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 99px;
            font-size: 0.8rem;
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 2rem;
            display: inline-block;
        }
        h1 {
            font-family: 'Outfit', sans-serif;
            font-size: 2.5rem;
            margin: 1rem 0;
            color: var(--secondary);
        }
        p {
            color: #64748B;
            line-height: 1.6;
            margin-bottom: 2rem;
        }
        .status-dot {
            width: 12px;
            height: 12px;
            background: #10B981;
            border-radius: 50%;
            display: inline-block;
            margin-right: 8px;
            box-shadow: 0 0 10px #10B981;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="version-badge">Production Version</div>
        <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
            <span class="status-dot"></span>
            <span style="font-weight: 600; color: #10B981;">STABLE</span>
        </div>
        <h1>Application Hub v1</h1>
        <p>This is the current production environment. It is optimized for maximum stability and performance across all regions.</p>
        <div style="font-size: 0.8rem; color: #94A3B8;">Host: ${process.env.HOSTNAME || 'local-v1'}</div>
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
