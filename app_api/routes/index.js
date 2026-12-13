const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Authenticate JSON Web Tokens
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header required'
        });
    }

    const parts = authHeader.split(' ');

    if (
        parts.length !== 2 ||
        parts[0].toLowerCase() !== 'bearer' ||
        !parts[1]
    ) {
        return res.status(401).json({
            message: 'Invalid authorization header'
        });
    }

    const token = parts[1];

    jwt.verify(
        token,
        process.env.JWT_SECRET,
        { algorithms: ['HS256'] },
        (err, decoded) => {
            if (err) {
                return res.status(401).json({
                    message: 'Invalid or expired token'
                });
            }

            req.auth = decoded;
            next();
        }
    );
}

// Authentication endpoints
router.post('/register', authController.register);
router.post('/login', authController.login);

// Public endpoints
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Protected administrative endpoints
router.post('/trips', authenticateJWT, tripsController.tripsAddTrip);

router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);

router.delete('/trips/:tripCode', authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
