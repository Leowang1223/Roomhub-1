import express from 'express';
import cors from 'cors';
import { getFurnitureCatalog } from '@/lib/crawler';

const PORT = Number(process.env.ADMIN_PORT ?? 4000);

const app = express();
app.use(cors());
app.use(express.json());

const renderHtml = async () => {
  const catalog = await getFurnitureCatalog(false);
  const sources = catalog?.statuses ?? [];
  const generatedAt = catalog?.timestamp ? new Date(catalog.timestamp).toLocaleString() : 'N/A';
  const rows = sources
    .map(
      (source) => `
      <tr>
        <td>${source.label}</td>
        <td>${source.type}</td>
        <td>${source.itemCount}</td>
        <td>${source.success ? '✅' : '⚠️'}</td>
        <td>${new Date(source.lastRun).toLocaleTimeString()}</td>
        <td>${source.error ?? '-'}</td>
      </tr>`
    )
    .join('');

  return `
    <html>
      <head>
        <meta charset="utf-8" />
        <title>RoomHub Admin</title>
        <style>
          body { font-family: Inter, 'Segoe UI', sans-serif; margin: 40px; background: #f7f7f8; }
          h1 { margin-bottom: 0.5rem; }
          table { width: 100%; border-collapse: collapse; background: #fff; }
          th, td { padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: left; font-size: 14px; }
          th { background: #f3f4f6; text-transform: uppercase; font-size: 12px; color: #6b7280; letter-spacing: 0.05em; }
          button { background: #111827; border: none; color: #fff; padding: 10px 18px; border-radius: 6px; cursor: pointer; }
          button:disabled { opacity: 0.6; cursor: not-allowed; }
          footer { margin-top: 1rem; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>RoomHub 爬蟲監控</h1>
        <p>最後更新：${generatedAt}</p>
        <button onclick="triggerRefresh()">手動重新爬蟲</button>
        <table>
          <thead>
            <tr>
              <th>來源</th>
              <th>類型</th>
              <th>資料筆數</th>
              <th>狀態</th>
              <th>最後執行</th>
              <th>訊息</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
        <footer>Port ${PORT} · 自動與 Next.js dev 模式一同啟動</footer>
        <script>
          async function triggerRefresh() {
            const btn = document.querySelector('button');
            btn.disabled = true;
            btn.textContent = '重新整理中...';
            try {
              await fetch('/refresh', { method: 'POST' });
              location.reload();
            } catch (err) {
              alert('重整失敗：' + err);
            } finally {
              btn.disabled = false;
              btn.textContent = '手動重新爬蟲';
            }
          }
        </script>
      </body>
    </html>
  `;
};

app.get('/', async (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(await renderHtml());
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', port: PORT });
});

app.get('/sources', async (_req, res) => {
  const catalog = await getFurnitureCatalog(false);
  res.json({
    timestamp: catalog?.timestamp,
    sources: catalog?.statuses ?? [],
  });
});

app.post('/refresh', async (_req, res) => {
  const catalog = await getFurnitureCatalog(true);
  res.json({
    timestamp: catalog?.timestamp,
    sources: catalog?.statuses ?? [],
  });
});

app.listen(PORT, () => {
  console.log(`[admin] server ready on http://localhost:${PORT}`);
});
