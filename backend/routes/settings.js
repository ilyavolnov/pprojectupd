const express = require('express');
const router = express.Router();
const { prepare, saveDatabase } = require('../database');

// Get all settings
router.get('/settings', async (req, res) => {
    try {
        const settings = await prepare('SELECT * FROM settings').all();
        
        const settingsObj = {};
        settings.forEach(setting => {
            settingsObj[setting.key] = setting.value;
        });

        res.json({
            success: true,
            data: settingsObj
        });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch settings'
        });
    }
});

// Update settings
router.put('/settings', async (req, res) => {
    try {
        // No Telegram settings anymore

        saveDatabase();


        res.json({
            success: true,
            message: 'Settings updated successfully'
        });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update settings'
        });
    }
});


module.exports = router;
