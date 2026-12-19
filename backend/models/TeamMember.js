
import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    role: {
      type: String,
      required: true,
      enum: [
        'Sales Executive',
        'Sales Manager',
        'Business Development',
        'Account Manager',
        'Team Lead',
        'Administrator',
      ],
    },
    status: {
      type: String,
      enum: ['Active', 'Away'],
      default: 'Active',
    },
    initials: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const TeamMember = mongoose.model('TeamMember', teamMemberSchema);

export default TeamMember;
