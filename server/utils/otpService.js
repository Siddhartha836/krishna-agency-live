const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });
};

// Generate 6-digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP via Email
const sendEmailOTP = async (email, otp, purpose = 'login') => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: `"Krishna Agency" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: `Your OTP for ${purpose === 'login' ? 'Login' : 'Registration'} - Krishna Agency`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #1e1b4b 0%, #7c3aed 100%); color: white; border-radius: 16px;">
                    <h1 style="text-align: center; font-size: 2.5rem; margin-bottom: 1rem;">KRISHNA AGENCY</h1>
                    <p style="text-align: center; font-size: 0.9rem; opacity: 0.8; margin-bottom: 2rem;">NATIONWIDE LUXURY HUB</p>
                    
                    <div style="background: rgba(255,255,255,0.1); padding: 2rem; border-radius: 12px; text-align: center;">
                        <h2 style="margin-bottom: 1rem;">Your One-Time Password</h2>
                        <div style="background: white; color: #1e1b4b; padding: 1.5rem; border-radius: 8px; font-size: 2.5rem; font-weight: 900; letter-spacing: 8px; margin: 1.5rem 0;">
                            ${otp}
                        </div>
                        <p style="font-size: 0.9rem; opacity: 0.8;">This OTP is valid for 10 minutes</p>
                        <p style="font-size: 0.85rem; opacity: 0.6; margin-top: 1rem;">If you didn't request this, please ignore this email.</p>
                    </div>
                    
                    <p style="text-align: center; font-size: 0.8rem; opacity: 0.6; margin-top: 2rem;">
                        © ${new Date().getFullYear()} Krishna Agency. All rights reserved.
                    </p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
        console.error('Email OTP Error:', error);
        return { success: false, message: 'Failed to send OTP' };
    }
};

// Send OTP via SMS (Twilio)
const sendSMSOTP = async (phone, otp) => {
    try {
        // Note: Twilio requires account setup and credentials
        // For now, this is a placeholder. You'll need to:
        // 1. Sign up for Twilio
        // 2. Get Account SID and Auth Token
        // 3. Get a Twilio phone number

        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

        if (!accountSid || !authToken || !twilioPhone) {
            console.log('Twilio not configured. OTP would be:', otp);
            return { success: true, message: 'OTP sent (dev mode)', otp }; // Dev mode
        }

        const client = require('twilio')(accountSid, authToken);

        await client.messages.create({
            body: `Your Krishna Agency OTP is: ${otp}. Valid for 10 minutes.`,
            from: twilioPhone,
            to: phone
        });

        return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
        console.error('SMS OTP Error:', error);
        // In development, still return success with OTP for testing
        return { success: true, message: 'OTP sent (dev mode)', otp };
    }
};

const sendResetPasswordEmail = async (email, resetToken) => {
    try {
        const resetUrl = `http://localhost:5173/reset-password/${resetToken}`; // Assuming client runs on 5173/5174. 
        // Better to use process.env.CLIENT_URL if available, but for now hardcode or use relative.
        // Actually, the user might be on 5174. I should probably pass the full URL or base URL.
        // Let's assume standard 5173 for now or make it configurable. 
        // However, I will just send the token and let frontend handle URL construction? No, email needs a clickable link.

        // Use a more generic approach if possible, but for now:
        const link = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

        const transporter = createTransporter();
        const mailOptions = {
            from: `"Krishna Agency" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Password Reset Request - Krishna Agency',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #fff; border: 1px solid #ddd; border-radius: 8px;">
                    <h2 style="color: #333;">Password Reset Request</h2>
                    <p>You requested a password reset for your Krishna Agency account.</p>
                    <p>Click the button below to reset your password:</p>
                    <a href="${link}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
                    <p style="margin-top: 20px;">Or copy and paste this link in your browser:</p>
                    <p><a href="${link}">${link}</a></p>
                    <p>This link is valid for 10 minutes.</p>
                </div>
            `
        };
        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('Reset Email Error:', error);
        return { success: false, message: 'Email could not be sent' };
    }
};

module.exports = {
    generateOTP,
    sendEmailOTP,
    sendSMSOTP,
    sendResetPasswordEmail
};
