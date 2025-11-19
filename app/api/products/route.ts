import { NextResponse } from 'next/server';
import { getFurnitureCatalog } from '@/lib/crawler';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const refresh = searchParams.get('refresh') === 'true';
    const catalog = await getFurnitureCatalog(refresh);

    return NextResponse.json({
      data: catalog?.data ?? [],
      meta: {
        total: catalog?.data.length ?? 0,
        generatedAt: catalog?.timestamp,
        refreshed: refresh,
        sources: catalog?.statuses ?? [],
      },
    });
  } catch (error) {
    console.error('Failed to load catalog', error);
    return NextResponse.json(
      {
        error: 'FAILED_TO_LOAD_CATALOG',
      },
      { status: 500 }
    );
  }
}
