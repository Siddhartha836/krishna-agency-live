const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await User.findById(decoded.id).select('-password');

            if (!user) {
                return res.status(401).json({ message: 'User manifest not found.' });
            }

            // High-Security Session Synchronization Check
            if (decoded.sessionId && user.activeSessionId && decoded.sessionId !== user.activeSessionId) {
                return res.status(401).json({
                    message: 'New login detected on another device. This session has been terminated.',
                    sessionExpired: true
                });
            }

            req.user = user;
            next();
        } catch (error) {
            console.error('[DIVINE AUTH ERROR]:', error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
