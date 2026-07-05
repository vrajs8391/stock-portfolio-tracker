const mongoose = require("mongoose");

const dividendSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    amountPerShare: {
        type: Number,
        required: true,
        min: 0
    }
}, { _id: true });

const stockSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    shares: {
        type: Number,
        required: true,
        min: 0
    },

    purchasePrice: {
        type: Number,
        required: true,
        min: 0
    },

    currentPrice: {
        type: Number,
        required: true,
        min: 0
    },

    dividends: {
        type: [dividendSchema],
        default: []
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Stock", stockSchema);