import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const crawlerProductsPath = path.join(process.cwd(), '..', 'crawler', 'products.json');

export async function GET() {
  try {
    const file = await fs.readFile(crawlerProductsPath, 'utf-8');
    const payload = JSON.parse(file);
    const products = Array.isArray(payload.products) ? payload.products : payload;

    return NextResponse.json({
      products,
      updatedAt: payload.updatedAt ?? null,
    });
  } catch (error: any) {
    if (error?.code === 'ENOENT') {
      return NextResponse.json({ products: [], updatedAt: null });
    }

    console.error('[crawler/products] failed to load data:', error);
    return NextResponse.json({ error: 'Failed to read crawler dataset' }, { status: 500 });
  }
}
