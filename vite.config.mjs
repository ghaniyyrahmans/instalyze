import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, 'data');

function localDataFolderPlugin() {
  return {
    name: 'local-data-folder',
    configureServer(server) {
      server.middlewares.use('/data', (request, response, next) => {
        let requestedFile;

        try {
          requestedFile = decodeURIComponent((request.url || '').split('?')[0]).replace(/^\/+/, '');
        } catch {
          next();
          return;
        }

        const filePath = path.resolve(dataDir, requestedFile);
        const insideData = filePath === dataDir || filePath.startsWith(`${dataDir}${path.sep}`);

        if (!insideData) {
          next();
          return;
        }

        if (requestedFile === '') {
          fs.readdir(dataDir, (error, names) => {
            if (error) {
              next();
              return;
            }

            Promise.all(names.map((name) => new Promise((resolve) => {
              fs.stat(path.join(dataDir, name), (statError, stats) => {
                resolve({ name, isFile: !statError && stats.isFile() });
              });
            }))).then((results) => {
              const files = results
                .filter((entry) => entry.isFile && /\.(zip|json)$/i.test(entry.name))
                .map((entry) => ({ name: entry.name, url: `/data/${encodeURIComponent(entry.name)}` }));

              response.setHeader('Content-Type', 'application/json; charset=utf-8');
              response.end(JSON.stringify(files));
            });
          });
          return;
        }

        const extension = path.extname(filePath).toLowerCase();
        if (extension !== '.json' && extension !== '.zip') {
          next();
          return;
        }

        fs.readFile(filePath, (error, content) => {
          if (error) {
            next();
            return;
          }

          response.setHeader('Content-Type', extension === '.zip' ? 'application/zip' : 'application/json; charset=utf-8');
          response.end(content);
        });
      });
    },
  };
}

function staticDirectoryIndexPlugin() {
  return {
    name: 'static-directory-index',
    configureServer(server) {
      const publicDir = path.resolve(__dirname, 'public');

      server.middlewares.use((request, response, next) => {
        const pathname = decodeURIComponent((request.url || '').split('?')[0]);

        if (!pathname.endsWith('/')) {
          next();
          return;
        }

        const filePath = path.resolve(publicDir, `.${pathname}`, 'index.html');

        if (!filePath.startsWith(`${publicDir}${path.sep}`)) {
          next();
          return;
        }

        fs.readFile(filePath, (error, content) => {
          if (error) {
            next();
            return;
          }

          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(content);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localDataFolderPlugin(), staticDirectoryIndexPlugin()],
});
