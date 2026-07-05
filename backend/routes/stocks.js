const auth = require("../middleware/auth");

const express = require("express");
const router = express.Router();

const Stock = require("../models/Stock");

// CREATE STOCK
router.post("/", auth, async (req, res) => {

    try {
        const stock = await Stock.create({
            user: req.user.id,
            companyName: req.body.companyName.toUpperCase(),
            shares: req.body.shares,
            purchasePrice: req.body.purchasePrice,
            currentPrice: req.body.currentPrice
        });
        res.status(201).json(stock);
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});


// GET ALL STOCKS
router.get("/", auth, async (req, res) => {

    try {
        const stocks = await Stock.find({
            user: req.user.id
        }).sort({
            companyName: 1
        });

        const result = stocks.map((stock, index) => {
            const totalInvestment = stock.shares * stock.purchasePrice;
            const marketValue = stock.shares * stock.currentPrice;
            const profitLoss = marketValue - totalInvestment;
            const profitLossPercent =
                totalInvestment > 0
                    ? (profitLoss / totalInvestment) * 100
                    : 0;

            return {
                srNo: index + 1,
                _id: stock._id,
                companyName: stock.companyName,
                shares: stock.shares,
                purchasePrice: stock.purchasePrice,
                currentPrice: stock.currentPrice,
                totalInvestment: totalInvestment.toFixed(2),
                marketValue: marketValue.toFixed(2),
                profitLoss: profitLoss.toFixed(2),
                profitLossPercent: profitLossPercent.toFixed(2),
                totalDividend: stock.dividends.reduce(

                    (sum, dividend) =>
                        sum +
                        dividend.amountPerShare *
                        stock.shares,
                    0
                ).toFixed(2),

                dividends: stock.dividends
            };
        });
        res.json(result);
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});


// UPDATE STOCK
router.put("/:id", auth, async (req, res) => {

    try {
        const updatedStock =
            await Stock.findOneAndUpdate(
                {
                    _id: req.params.id,
                    user: req.user.id
                },
                {
                    companyName: req.body.companyName.toUpperCase(),
                    shares: req.body.shares,
                    purchasePrice: req.body.purchasePrice,
                    currentPrice: req.body.currentPrice
                },
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedStock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }
        res.json(updatedStock);
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});

// ADD DIVIDEND

router.post("/:id/dividend", auth, async (req, res) => {

    try {
        const stock = await Stock.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        stock.dividends.push({
            date: req.body.date,
            amountPerShare: req.body.amountPerShare
        });

        await stock.save();

        res.json({
            success: true,
            message: "Dividend added successfully",
            dividends: stock.dividends
        });
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});

// GET DIVIDEND HISTORY

router.get("/:id/dividend", auth, async (req, res) => {

    try {
        const stock = await Stock.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        const dividends = stock.dividends.map(dividend => ({
            _id: dividend._id,
            date: dividend.date,
            amountPerShare: dividend.amountPerShare,
            totalAmount:
                dividend.amountPerShare *
                stock.shares
        }));

        res.json(dividends);
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});

// DELETE DIVIDEND

router.delete("/:stockId/dividend/:dividendId", auth, async (req, res) => {

    try {
        const stock = await Stock.findOne({
            _id: req.params.stockId,
            user: req.user.id
        });

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        stock.dividends =
            stock.dividends.filter(dividend =>
                dividend._id.toString() !==
                req.params.dividendId
            );

        await stock.save();

        res.json({
            success: true,
            message: "Dividend deleted successfully"
        });
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});


// DELETE STOCK
router.delete("/:id", auth, async (req, res) => {

    try {
        const stock = await Stock.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        res.json({
            success: true,
            message: "Stock deleted successfully"
        });
    }

    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

});

module.exports = router;