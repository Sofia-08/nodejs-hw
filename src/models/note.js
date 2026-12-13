import { Schema, model } from 'mongoose';

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      default: '',
    },
    tag: {
      type: String,
      enum: ['Todo', 'In progress', 'Done', 'Work', 'Personal'],
      default: 'Todo',
    },
  },
  {
    timestamps: true,
  }
);

export const Note = model('Note', noteSchema);
