// Latest deployment check
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const Expense = require("./models/Expense");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// Middleware
app.use(cors({
    origin: function (origin, callback) {
        const isVercelPreview = origin && 
            /^https:\/\/cashflow1-frontend-[a-z0-9]+-yashikayashika824-1545s-projects\.vercel\.app$/.test(origin);

        if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Authentication routes
app.use("/api/auth", authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch((error) => console.log("MongoDB Connection Error:", error));

// Home route
app.get("/", (req, res) => {
    res.send("CashFlow Backend is Running!");
});

// Add a new expense



// Add a new expense
app.post("/api/expenses", authMiddleware, async (req, res) => {
    try {
        const expense = new Expense({
            userId: req.userId,
            name: req.body.name,
            amount: req.body.amount,
            category: req.body.category,
            date: req.body.date,
            recurring: req.body.recurring
        });

        const savedExpense = await expense.save();
        res.status(201).json(savedExpense);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get only the logged-in user's expenses
app.get("/api/expenses", authMiddleware, async (req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.userId
        });

        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete only the logged-in user's expense
app.delete("/api/expenses/:id", authMiddleware, async (req, res) => {
    try {
        const deletedExpense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

