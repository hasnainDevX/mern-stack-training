import mongoose from "mongoose";

const Schema = mongoose.Schema;

export const PlayerSchema = new Schema({
    firstName: {
        type: String,
        required: 'Enter the first name'
    },
    lastName: {
        type: String,
        required: 'Enter the last name'
    },
    email: {
        type: String,
        required: 'Enter the email'
    },
    phone: {
        type: String,
        required: 'Enter the phone number'
    },
    team: {
        type: String,
        required: 'Enter the team name'
    },
    isCoach: {
        type: Boolean,
        required: 'Is the player a coach?'
    },
    speed: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
    },
    endurance: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
    },
    ability: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
    },
    tactical: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
    },
    techniques: {
        type: Number,
        enum: [1, 2, 3, 4, 5],
    },
    created_date: {
        type: Date,
        default: Date.now
    }
})