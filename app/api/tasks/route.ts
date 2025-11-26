import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Task from '@/lib/models/Task';

// GET: 全タスク取得
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const completed = searchParams.get('completed');
    const priority = searchParams.get('priority');

    let query: any = {};

    if (completed !== null) {
      query.completed = completed === 'true';
    }

    if (priority) {
      query.priority = priority;
    }

    const tasks = await Task.find(query).sort({ completed: 1, createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    console.error('GET /api/tasks エラー:', error);
    return NextResponse.json(
      { success: false, error: 'タスクの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// POST: 新規タスク作成
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const task = await Task.create(body);

    return NextResponse.json(
      {
        success: true,
        data: task,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('POST /api/tasks エラー:', error);

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'タスクの作成に失敗しました' },
      { status: 500 }
    );
  }
}
