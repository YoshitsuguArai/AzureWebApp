import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  name: string;
  description: string;
  price: number;
  createdAt: Date;
}

const ItemSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, '名前を入力してください'],
    maxlength: [100, '名前は100文字以内で入力してください'],
  },
  description: {
    type: String,
    required: [true, '説明を入力してください'],
    maxlength: [500, '説明は500文字以内で入力してください'],
  },
  price: {
    type: Number,
    required: [true, '価格を入力してください'],
    min: [0, '価格は0以上で入力してください'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Item || mongoose.model<IItem>('Item', ItemSchema);
