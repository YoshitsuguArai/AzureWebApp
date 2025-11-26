import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'タイトルを入力してください'],
      maxlength: [200, 'タイトルは200文字以内で入力してください'],
      trim: true,
    },
    description: {
      type: String,
      maxlength: [1000, '説明は1000文字以内で入力してください'],
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// インデックスを作成してクエリを高速化
TaskSchema.index({ completed: 1, createdAt: -1 });
TaskSchema.index({ priority: 1, dueDate: 1 });

export default mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
