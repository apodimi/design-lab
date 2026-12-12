import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

export async function createBriefServer({ directory = fileURLToPath(new URL('../assets/brief-wizard/', import.meta.url)), port = 4173 } = {}) {
  const root = await realpath(directory);
  const allowed = new Set(['index.html','wizard.css','wizard.js','questions.json']);
  const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};
  const server = createServer(async (request,response) => {
    try {
      if (!['GET','HEAD'].includes(request.method)) { response.writeHead(405,{'Allow':'GET, HEAD'}).end(); return; }
      const path = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
      const name = path === '/' ? 'index.html' : path.slice(1);
      if (!allowed.has(name)) { response.writeHead(404).end('Not found'); return; }
      const file = await realpath(resolve(root,name));
      if (!file.startsWith(root + sep)) { response.writeHead(404).end('Not found'); return; }
      const bytes = await readFile(file);
      response.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}).end(request.method === 'HEAD' ? undefined : bytes);
    } catch { response.writeHead(404).end('Not found'); }
  });
  await new Promise((ready,reject) => { server.once('error',reject); server.listen(port,'127.0.0.1',ready); });
  return {server,url:`http://127.0.0.1:${server.address().port}/`};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2), options = {}; let open = false;
    for (let index = 0; index < args.length; index++) {
      const arg = args[index];
      if (arg === '--open') open = true;
      else if (arg === '--port') { const value = args[++index]; options.port = value === undefined ? NaN : Number(value); if (!Number.isInteger(options.port) || options.port < 0 || options.port > 65535) throw new Error('Use --port with a number from 0 to 65535.'); }
      else if (arg === '--dir') { const value = args[++index]; if (!value) throw new Error('Use --dir with a directory path.'); options.directory = resolve(value); }
      else if (arg === '--help') { console.log('Usage: node scripts/serve-brief.mjs [--open] [--port 4173] [--dir /path/to/wizard]'); process.exit(0); }
      else throw new Error(`Unknown option: ${arg}`);
    }
    const {server,url} = await createBriefServer(options);
    console.log(`Design Lab brief wizard: ${url}`);
    console.log('Drafts and files stay in your browser. Download the package and share it with your designer.');
    process.on('SIGINT',() => server.close(() => process.exit(0)));
    process.on('SIGTERM',() => server.close(() => process.exit(0)));
    if (open) {
      const command = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'cmd' : 'xdg-open';
      const arguments_ = process.platform === 'win32' ? ['/c','start','',url] : [url];
      const child = spawn(command,arguments_,{stdio:'ignore'});
      child.on('error',() => console.log(`Open this address in your browser: ${url}`));
      child.on('exit',code => { if (code) console.log(`Open this address in your browser: ${url}`); });
    }
  } catch (error) { console.error(`Could not start the brief wizard: ${error.message}`); process.exitCode = 1; }
}
