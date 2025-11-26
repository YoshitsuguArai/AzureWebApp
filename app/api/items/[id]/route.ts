import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Item from '@/lib/models/Item';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET: 特定のアイテム取得
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    await connectDB();
    const item = await Item.findById(id);

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'アイテムが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error('GET /api/items/[id] エラー:', error);
    return NextResponse.json(
      { success: false, error: 'アイテムの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// PUT: アイテム更新
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    await connectDB();
    const body = await request.json();

    const item = await Item.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'アイテムが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: item,
    });
  } catch (error: any) {
    console.error('PUT /api/items/[id] エラー:', error);

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'アイテムの更新に失敗しました' },
      { status: 500 }
    );
  }
}

// DELETE: アイテム削除
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    await connectDB();
    const item = await Item.findByIdAndDelete(id);

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'アイテムが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {},
    });
  } catch (error) {
    console.error('DELETE /api/items/[id] エラー:', error);
    return NextResponse.json(
      { success: false, error: 'アイテムの削除に失敗しました' },
      { status: 500 }
    );
  }
}
