import { NextResponse } from 'next/server';
import { getFurnitureById } from '@/lib/crawler';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await getFurnitureById(id);
    if (!product) {
      return NextResponse.json(
        { error: 'NOT_FOUND' },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      data: product,
    });
  } catch (error) {
    console.error('Failed to load product', error);
    return NextResponse.json(
      { error: 'FAILED_TO_LOAD_PRODUCT' },
      {
        status: 500,
      }
    );
  }
}
