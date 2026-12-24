import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { handleStatus, handleLogin, handleLogout } from "./server/gym/http.js";
import { handleEditStatus, handleEditLogin, handleEditSave } from "./server/edit/http.js";

function localApiPlugin() {
  return {
    name: "local-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0] || "";
        try {
          if (url === "/api/gym/status") return handleStatus(req, res);
          if (url === "/api/gym/login") return handleLogin(req, res);
          if (url === "/api/gym/logout") return handleLogout(req, res);
          if (url === "/api/edit/status") return handleEditStatus(req, res);
          if (url === "/api/edit/login") return handleEditLogin(req, res);
          if (url === "/api/edit/save") return handleEditSave(req, res);
        } catch {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ message: "Local API error." }));
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] == null) process.env[key] = value;
  }

  return {
    plugins: [react(), localApiPlugin()],
  };
});
