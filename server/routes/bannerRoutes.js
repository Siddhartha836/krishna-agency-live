const express = require('express');
const router = express.Router();
const Banner = require('../models/Banner');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all active banners
// @route   GET /api/banners
// @access  Public
router.get('/', async (req, res) => {
    console.log('🎨 Banner route hit!');
    try {
        const banners = await Banner.find({ isActive: true }).sort({ order: 1 });
        console.log(`✅ Found ${banners.length} active banners`);
        res.json(banners);
    } catch (error) {
        console.error('❌ Banner error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @desc    Get all banners (including inactive)
// @route   GET /api/banners/all
// @access  Private/Admin
router.get('/all', protect, admin, async (req, res) => {
    try {
        const banners = await Banner.find().sort({ order: 1 });
        res.json(banners);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @desc    Get single banner
// @route   GET /api/banners/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }
        res.json(banner);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @desc    Create banner
// @route   POST /api/banners
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const { title, subtitle, image, link, buttonText, backgroundColor, textColor, order } = req.body;

        const banner = await Banner.create({
            title,
            subtitle,
            image,
            link,
            buttonText,
            backgroundColor,
            textColor,
            order: order || 0
        });

        res.status(201).json(banner);
    } catch (error) {
        res.status(400).json({ message: 'Invalid banner data', error: error.message });
    }
});

// @desc    Update banner
// @route   PUT /api/banners/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);

        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }

        const updatedBanner = await Banner.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json(updatedBanner);
    } catch (error) {
        res.status(400).json({ message: 'Update failed', error: error.message });
    }
});

// @desc    Delete banner
// @route   DELETE /api/banners/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);

        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }

        await banner.deleteOne();
        res.json({ message: 'Banner removed' });
    } catch (error) {
        res.status(500).json({ message: 'Delete failed', error: error.message });
    }
});

// @desc    Toggle banner active status
// @route   PATCH /api/banners/:id/toggle
// @access  Private/Admin
router.patch('/:id/toggle', protect, admin, async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);

        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }

        banner.isActive = !banner.isActive;
        await banner.save();

        res.json(banner);
    } catch (error) {
        res.status(500).json({ message: 'Toggle failed', error: error.message });
    }
});

module.exports = router;
