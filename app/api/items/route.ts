import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Item from '@/lib/models/Item';

// GET: 全アイテム取得
export async function GET() {
  try {
    await connectDB();
    const items = await Item.find({}).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error('GET /api/items エラー:', error);
    return NextResponse.json(
      { success: false, error: 'アイテムの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// POST: 新規アイテム作成
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const item = await Item.create(body);

    return NextResponse.json({
      success: true,
      data: item,
    }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/items エラー:', error);

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'アイテムの作成に失敗しました' },
      { status: 500 }
    );
  }
}
