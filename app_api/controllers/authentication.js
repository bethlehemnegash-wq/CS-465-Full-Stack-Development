const passport = require('passport');
const User = require('../models/user');

// Register a new user
const register = async (req, res) => {
    const { name, email, password } = req.body || {};

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        const user = new User({
            name: name.trim(),
            email: email.trim().toLowerCase()
        });

        user.setPassword(password);
        await user.save();

        return res.status(201).json({
            token: user.generateJWT()
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

// Authenticate an existing user
const login = (req, res, next) => {
    const { email, password } = req.body || {};

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    passport.authenticate('local', {
        session: false
    }, (err, user, info) => {
        if (err) {
            return res.status(500).json({
                message: 'Authentication failed'
            });
        }

        if (user) {
            return res.status(200).json({
                token: user.generateJWT()
            });
        }

        return res.status(401).json({
            message: 'Incorrect email or password'
        });
    })(req, res, next);
};

module.exports = {
    register,
    login
};
