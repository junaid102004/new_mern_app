// In routes/stripeRoutes.js
import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
});

export default router;
