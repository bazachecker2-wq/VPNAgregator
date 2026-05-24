import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  let mockServers = [
    { id: 1, name: "US-Cloudflare-V2", flag: "🇺🇸", ip: "104.21.32.41", protocol: "VMess", latency: 42, health: "Healthy", traffic: "1.2 GB / 400 Mbps", link: "vmess://eyJhZGQiOiIxMDQuMjEuMzIuNDEiLCJhaWQiOiIwIiwiaG9zdCI6IiIsImlkIjoiZmYzYjJlMjQtYzI5NC00ZGEzLThhM2YtMzc4YjE0YWY1ZDZlIiwibmV0Ijoic3MiLCJwYXRoIjoiIiwicG9ydCI6IjQ0MyIsInBzIjoiVVMtQ2xvdWRmbGFyZS1WMiIsInRscyI6InRscyIsInR5cGUiOiJub25lIiwidm90ZSI6IiIsInNuaSI6IiJ9" },
    { id: 2, name: "DE-Hetzner-WG01", flag: "🇩🇪", ip: "78.46.120.14", protocol: "WireGuard", latency: 118, health: "Healthy", traffic: "14.2 GB / 1 Gbps", link: "wireguard://cHVibGljLWtleUBpcC1hZGRyZXNzOjUxODIw" },
    { id: 3, name: "JP-Oracle-VLESS", flag: "🇯🇵", ip: "152.67.24.11", protocol: "VLESS", latency: 28, health: "Healthy", traffic: "892 MB / 200 Mbps", link: "vless://ZmYzYjJlMjQtYzI5NC00ZGEzLThhM2YtMzc4YjE0YWY1ZDZlQDE1Mi42Ny4yNC4xMTo0NDM/security=reality&sni=google.com&fp=chrome&type=grpc&serviceName=grpc#JP-Oracle-VLESS" },
  ];

  // Background monitoring simulation
  setInterval(() => {
    mockServers = mockServers.map(s => ({
      ...s,
      latency: Math.max(10, s.latency + (Math.random() * 20 - 10)),
      health: Math.random() > 0.05 ? "Healthy" : "Dead"
    })).filter(s => s.health !== "Dead" || Math.random() > 0.5); // "Delete" slow/dead or revive

    if (mockServers.length < 6) {
      const protocols = ["Shadowsocks", "VMess", "VLESS", "WireGuard"];
      const countries = [
        { name: "Finland-Helsinki", flag: "🇫🇮", ip: "95.216.0.1" },
        { name: "SG-Vultr", flag: "🇸🇬", ip: "139.180.128.1" },
        { name: "NL-DigitalOcean", flag: "🇳🇱", ip: "188.166.0.1" }
      ];
      const randomCountry = countries[Math.floor(Math.random() * countries.length)];
      const id = Date.now();
      mockServers.push({
        id,
        name: `${randomCountry.name}-${id.toString().slice(-4)}`,
        flag: randomCountry.flag,
        ip: randomCountry.ip,
        protocol: protocols[Math.floor(Math.random() * protocols.length)],
        latency: Math.floor(Math.random() * 200) + 20,
        health: "Healthy",
        traffic: "0 B / 1 Gbps",
        link: "ss://Y2hhY2hhMjAtaWV0Zi1wbHlreTpzZWNyZXRAaXAtYWRkcmVzczoxMjM0NQ==#NewServer"
      });
    }
  }, 10000);

  app.get("/api/servers", (req, res) => {
    res.json(mockServers);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
