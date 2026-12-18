
import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    value: {
      type: Number,
      required: true,
      min: 0,
    },

    closingDate: {
      type: Date,
      required: true,
    },

    assignedTo: {
      type: String,
      required: true,
      trim: true,
    },

    initials: {
      type: String,
      required: true,
      trim: true,
    },

    health: {
      type: String,
      enum: ['On Track', 'Need Attention', 'At Risk'],
      default: 'On Track',
    },

    stage: {
      type: String,
      enum: ['New', 'Contacted', 'Negotiation', 'Closed Won', 'Closed Lost'],
      default: 'New',
    },
  },
  {
    timestamps: true,
  }
);

const Deal = mongoose.model('Deal', dealSchema);

export default Deal;
