'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

type CrawlJobStatus = 'Queued' | 'Running' | 'Completed';

interface CrawlJob {
  id: number;
  sourceUrl: string;
  category: string;
  frequency: 'Hourly' | 'Daily' | 'Weekly';
  status: CrawlJobStatus;
  itemsFound: number;
  lastRun: string;
}

interface ProductEntry {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  status: 'Draft' | 'Live';
  lastUpdated: string;
}

interface OrderRecord {
  id: string;
  productName: string;
  category: string;
  quantity: number;
  revenue: number;
  profit: number;
  date: string;
  channel: 'Web' | 'Retail' | 'Marketplace';
}

interface CrawledProduct {
  id?: number | string;
  title?: string;
  name?: string;
  category?: string;
  price?: number;
  cost?: number;
  stock?: number;
  inventory?: number;
  tags?: string[];
  updatedAt?: string;
  crawledAt?: string;
  score?: number;
}

const initialCrawlJobs: CrawlJob[] = [
  {
    id: 1,
    sourceUrl: 'https://data.roomhub.ai/trends/daily',
    category: 'Sofa',
    frequency: 'Daily',
    status: 'Running',
    itemsFound: 42,
    lastRun: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 2,
    sourceUrl: 'https://designhub.io/seasonal',
    category: 'Chair',
    frequency: 'Weekly',
    status: 'Queued',
    itemsFound: 0,
    lastRun: '',
  },
  {
    id: 3,
    sourceUrl: 'https://vendors.roomhub.ai/api/catalog',
    category: 'Table',
    frequency: 'Daily',
    status: 'Completed',
    itemsFound: 68,
    lastRun: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
];

const initialProducts: ProductEntry[] = [
  {
    id: 101,
    name: 'Luna Modular Sofa',
    category: 'Sofa',
    price: 1899,
    cost: 1260,
    stock: 24,
    status: 'Live',
    lastUpdated: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    id: 102,
    name: 'Nordic Oak Dining Set',
    category: 'Table',
    price: 1290,
    cost: 820,
    stock: 12,
    status: 'Live',
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: 103,
    name: 'Aero Mesh Task Chair',
    category: 'Chair',
    price: 420,
    cost: 205,
    stock: 65,
    status: 'Draft',
    lastUpdated: '',
  },
];

const initialOrders: OrderRecord[] = [
  {
    id: 'ORD-98011',
    productName: 'Luna Modular Sofa',
    category: 'Sofa',
    quantity: 2,
    revenue: 3798,
    profit: 1278,
    date: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    channel: 'Web',
  },
  {
    id: 'ORD-98012',
    productName: 'Nordic Oak Dining Set',
    category: 'Table',
    quantity: 1,
    revenue: 1290,
    profit: 470,
    date: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    channel: 'Retail',
  },
  {
    id: 'ORD-98013',
    productName: 'Velvet Accent Chair',
    category: 'Chair',
    quantity: 4,
    revenue: 1360,
    profit: 620,
    date: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    channel: 'Marketplace',
  },
  {
    id: 'ORD-98014',
    productName: 'Halo Floor Lamp',
    category: 'Lamps',
    quantity: 3,
    revenue: 585,
    profit: 240,
    date: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    channel: 'Web',
  },
];

function mapCrawlerProducts(rawProducts: CrawledProduct[]): ProductEntry[] {
  return rawProducts.map((item, index) => {
    const price = Number(item.price ?? 0);
    const fallbackCost = price ? Math.round(price * 0.65) : 0;
    const stock =
      Number(item.stock ?? item.inventory ?? 0) ||
      Math.max(10, Math.round((item.score ?? 2) * 8));

    return {
      id: typeof item.id === 'number' ? item.id : index + 1,
      name: item.title || item.name || `Crawler Item #${index + 1}`,
      category: item.category || item.tags?.[0] || 'Uncategorized',
      price,
      cost: Number(item.cost ?? fallbackCost),
      stock,
      status: 'Live',
      lastUpdated: item.updatedAt || item.crawledAt || '',
    };
  });
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);

export default function AdminDashboard() {
  const [crawlJobs, setCrawlJobs] = useState(initialCrawlJobs);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [crawlerMeta, setCrawlerMeta] = useState<{ count: number; updatedAt: string | null }>({
    count: initialProducts.length,
    updatedAt: null,
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [crawlForm, setCrawlForm] = useState({
    sourceUrl: '',
    category: '',
    frequency: 'Daily' as CrawlJob['frequency'],
  });
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    price: '',
    cost: '',
    stock: '',
    status: 'Draft' as ProductEntry['status'],
  });
  const loadCrawlerProducts = useCallback(async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/crawler/products');
      if (!response.ok) {
        throw new Error('Failed to load crawler dataset');
      }
      const payload = await response.json();
      if (Array.isArray(payload.products) && payload.products.length > 0) {
        const mapped = mapCrawlerProducts(payload.products as CrawledProduct[]);
        setProducts(mapped);
        setCrawlerMeta({
          count: mapped.length,
          updatedAt: payload.updatedAt || new Date().toISOString(),
        });
      } else {
        setCrawlerMeta({
          count: 0,
          updatedAt: payload.updatedAt || null,
        });
      }
    } catch (error) {
      console.error('Crawler data sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  }, []);
  useEffect(() => {
    loadCrawlerProducts();
  }, [loadCrawlerProducts]);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + order.revenue, 0),
    [orders]
  );

  const totalProfit = useMemo(
    () => orders.reduce((sum, order) => sum + order.profit, 0),
    [orders]
  );

  const totalUnits = useMemo(
    () => orders.reduce((sum, order) => sum + order.quantity, 0),
    [orders]
  );

  const activeCrawlerCount = useMemo(
    () => crawlJobs.filter((job) => job.status !== 'Completed').length,
    [crawlJobs]
  );

  const liveListings = useMemo(
    () => products.filter((product) => product.status === 'Live').length,
    [products]
  );

  const categoryRevenue = useMemo(() => {
    const map = new Map<string, { revenue: number; quantity: number }>();
    orders.forEach((order) => {
      const current = map.get(order.category) ?? { revenue: 0, quantity: 0 };
      current.revenue += order.revenue;
      current.quantity += order.quantity;
      map.set(order.category, current);
    });
    return Array.from(map.entries()).map(([category, stats]) => ({
      category,
      ...stats,
    }));
  }, [orders]);

  const productContribution = useMemo(() => {
    const map = new Map<string, { revenue: number; quantity: number }>();
    orders.forEach((order) => {
      const current = map.get(order.productName) ?? { revenue: 0, quantity: 0 };
      current.revenue += order.revenue;
      current.quantity += order.quantity;
      map.set(order.productName, current);
    });
    return Array.from(map.entries())
      .map(([productName, stats]) => ({ productName, ...stats }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);
  }, [orders]);

  const crawlerSyncLabel = useMemo(() => {
    if (crawlerMeta.updatedAt) {
      return new Date(crawlerMeta.updatedAt).toLocaleString('zh-TW', { hour12: false });
    }
    const timestamps = crawlJobs
      .map((job) => job.lastRun)
      .filter(Boolean)
      .map((value) => new Date(value).getTime());
    if (timestamps.length === 0) {
      return '尚未同步';
    }
    const latest = Math.max(...timestamps);
    return new Date(latest).toLocaleString('zh-TW', { hour12: false });
  }, [crawlerMeta.updatedAt, crawlJobs]);

  const handleAddCrawlJob = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!crawlForm.sourceUrl || !crawlForm.category) {
      return;
    }
    setCrawlJobs((prev) => [
      {
        id: Date.now(),
        sourceUrl: crawlForm.sourceUrl,
        category: crawlForm.category,
        frequency: crawlForm.frequency,
        status: 'Queued',
        itemsFound: 0,
        lastRun: '',
      },
      ...prev,
    ]);
    setCrawlForm({ sourceUrl: '', category: '', frequency: 'Daily' });
  };

  const advanceCrawlJob = (id: number) => {
    setCrawlJobs((prev) =>
      prev.map((job) => {
        if (job.id !== id) {
          return job;
        }
        const statusFlow: Record<CrawlJobStatus, CrawlJobStatus> = {
          Queued: 'Running',
          Running: 'Completed',
          Completed: 'Completed',
        };
        const nextStatus = statusFlow[job.status];
        const nextItems =
          job.status === 'Running'
            ? job.itemsFound + Math.floor(Math.random() * 20) + 10
            : job.itemsFound || Math.floor(Math.random() * 15) + 8;
        return {
          ...job,
          status: nextStatus,
          itemsFound: nextStatus === 'Completed' ? nextItems : job.itemsFound,
          lastRun: nextStatus === 'Completed' ? new Date().toISOString() : job.lastRun,
        };
      })
    );
  };

  const handleAddProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!productForm.name || !productForm.category) {
      return;
    }
    const price = Number(productForm.price) || 0;
    const cost = Number(productForm.cost) || 0;
    const stock = Number(productForm.stock) || 0;
    setProducts((prev) => [
      {
        id: Date.now(),
        name: productForm.name,
        category: productForm.category,
        price,
        cost,
        stock,
        status: productForm.status,
        lastUpdated: productForm.status === 'Live' ? new Date().toISOString() : '',
      },
      ...prev,
    ]);
    setProductForm({
      name: '',
      category: '',
      price: '',
      cost: '',
      stock: '',
      status: 'Draft',
    });
  };

  const toggleProductStatus = (id: number) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id !== id) {
          return product;
        }
        const nextStatus = product.status === 'Live' ? 'Draft' : 'Live';
        return {
          ...product,
          status: nextStatus,
          lastUpdated: nextStatus === 'Live' ? new Date().toISOString() : product.lastUpdated,
        };
      })
    );
  };

  return (
    <div className="dashboard">
      <header>
        <div>
          <h1>RoomHub 管理後台</h1>
          <p>Port 4000 · 爬蟲資料、商品上架、營收與單量一站式控台</p>
          <div className="badge">
            爬蟲同步 · {hasHydrated ? crawlerSyncLabel : '同步準備中'}
            {hasHydrated && crawlerMeta.count > 0 ? ` · ${crawlerMeta.count} 筆` : ''}
          </div>
        </div>
        <div className="header-actions">
          <button
            className="ghost-btn"
            type="button"
            onClick={loadCrawlerProducts}
            disabled={isSyncing}
          >
            {isSyncing ? '同步中...' : '載入爬蟲資料'}
          </button>
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            前往前台
          </a>
        </div>
      </header>

      <section className="grid">
        <div className="card">
          <p className="stat-label">今日累計營收</p>
          <div className="stat-value">{formatCurrency(totalRevenue)}</div>
          <p className="muted">平均訂單金額 {formatCurrency(orders.length ? totalRevenue / orders.length : 0)}</p>
        </div>
        <div className="card">
          <p className="stat-label">商品營利</p>
          <div className="stat-value">{formatCurrency(totalProfit)}</div>
          <p className="muted">毛利率 {(totalRevenue ? (totalProfit / totalRevenue) * 100 : 0).toFixed(1)}%</p>
        </div>
        <div className="card">
          <p className="stat-label">商品單量紀錄</p>
          <div className="stat-value">{totalUnits}</div>
          <p className="muted">{orders.length} 筆已完成訂單</p>
        </div>
        <div className="card">
          <p className="stat-label">執行中工作</p>
          <div className="stat-value">{activeCrawlerCount}</div>
          <p className="muted">
            上架商品 {liveListings} / 爬蟲任務 {crawlJobs.length}
          </p>
        </div>
      </section>

      <section className="split">
        <div className="card">
          <h2 className="section-title">爬蟲資料管理</h2>
          <p className="muted">新增來源、監控狀態與資料量</p>

          <form onSubmit={handleAddCrawlJob}>
            <div>
              <label htmlFor="sourceUrl">來源 / API</label>
              <input
                id="sourceUrl"
                placeholder="https://vendor-api.example.com/feed"
                value={crawlForm.sourceUrl}
                onChange={(event) => setCrawlForm((prev) => ({ ...prev, sourceUrl: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="category">對應品類</label>
              <input
                id="category"
                placeholder="例如：Chair / Sofa"
                value={crawlForm.category}
                onChange={(event) => setCrawlForm((prev) => ({ ...prev, category: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="frequency">更新頻率</label>
              <select
                id="frequency"
                value={crawlForm.frequency}
                onChange={(event) =>
                  setCrawlForm((prev) => ({ ...prev, frequency: event.target.value as CrawlJob['frequency'] }))
                }
              >
                <option value="Hourly">Hourly</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
            <button className="primary-btn" type="submit">
              加入爬蟲
            </button>
          </form>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>來源</th>
                  <th>品類</th>
                  <th>頻率</th>
                  <th>資料量</th>
                  <th>狀態</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {crawlJobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.sourceUrl.replace('https://', '').split('/')[0]}</td>
                    <td>{job.category}</td>
                    <td>{job.frequency}</td>
                    <td>{job.itemsFound}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          job.status === 'Queued'
                            ? 'status-pending'
                            : job.status === 'Running'
                              ? 'status-running'
                              : 'status-completed'
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td className="table-actions">
                      {job.status !== 'Completed' && (
                        <button type="button" onClick={() => advanceCrawlJob(job.id)}>
                          推進
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">商品上架控台</h2>
          <p className="muted">草稿、定價與庫存控管</p>

          <form onSubmit={handleAddProduct}>
            <div>
              <label htmlFor="productName">商品名稱</label>
              <input
                id="productName"
                placeholder="產品名稱"
                value={productForm.name}
                onChange={(event) => setProductForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="productCategory">品類</label>
              <input
                id="productCategory"
                placeholder="例如：Lighting"
                value={productForm.category}
                onChange={(event) => setProductForm((prev) => ({ ...prev, category: event.target.value }))}
              />
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' }}>
              <div>
                <label htmlFor="productPrice">售價</label>
                <input
                  id="productPrice"
                  type="number"
                  placeholder="0"
                  value={productForm.price}
                  onChange={(event) => setProductForm((prev) => ({ ...prev, price: event.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="productCost">成本</label>
                <input
                  id="productCost"
                  type="number"
                  placeholder="0"
                  value={productForm.cost}
                  onChange={(event) => setProductForm((prev) => ({ ...prev, cost: event.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="productStock">庫存</label>
                <input
                  id="productStock"
                  type="number"
                  placeholder="0"
                  value={productForm.stock}
                  onChange={(event) => setProductForm((prev) => ({ ...prev, stock: event.target.value }))}
                />
              </div>
            </div>
            <div>
              <label htmlFor="productStatus">狀態</label>
              <select
                id="productStatus"
                value={productForm.status}
                onChange={(event) =>
                  setProductForm((prev) => ({ ...prev, status: event.target.value as ProductEntry['status'] }))
                }
              >
                <option value="Draft">Draft</option>
                <option value="Live">Live</option>
              </select>
            </div>
            <button className="primary-btn" type="submit">
              建立商品
            </button>
          </form>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>商品</th>
                  <th>品類</th>
                  <th>售價</th>
                  <th>庫存</th>
                  <th>狀態</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{formatCurrency(product.price)}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          product.status === 'Live' ? 'status-live' : 'status-draft'
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button type="button" onClick={() => toggleProductStatus(product.id)}>
                        {product.status === 'Live' ? '下架' : '上架'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="split">
        <div className="card">
          <h2 className="section-title">商品營利統計</h2>
          <p className="muted">依品類追蹤營收與單量</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>品類</th>
                  <th>營收</th>
                  <th>銷售量</th>
                </tr>
              </thead>
              <tbody>
                {categoryRevenue.map((row) => (
                  <tr key={row.category}>
                    <td>{row.category}</td>
                    <td>{formatCurrency(row.revenue)}</td>
                    <td>{row.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="section-title" style={{ marginTop: 24 }}>
            熱銷商品
          </h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>商品</th>
                  <th>營收</th>
                  <th>單量</th>
                </tr>
              </thead>
              <tbody>
                {productContribution.map((item) => (
                  <tr key={item.productName}>
                    <td>{item.productName}</td>
                    <td>{formatCurrency(item.revenue)}</td>
                    <td>{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">最新訂單</h2>
          <p className="muted">即時掌握商品單量紀錄</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>訂單</th>
                  <th>商品</th>
                  <th>數量</th>
                  <th>渠道</th>
                  <th>營收</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.productName}</td>
                    <td>{order.quantity}</td>
                    <td>{order.channel}</td>
                    <td>{formatCurrency(order.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
