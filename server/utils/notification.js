const nodemailer = require('nodemailer');
const twilio = require('twilio');

// Email Configuration
const transporter = nodemailer.createTransport({
    service: 'gmail', // Or your SMTP provider
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// SMS Configuration
const client = new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// @desc Send Email Notification
const sendEmail = async (to, subject, html) => {
    try {
        const mailOptions = {
            from: `"Krishna Agency" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html
        };
        await transporter.sendMail(mailOptions);
        console.log(`📧 Email sent to ${to}`);
    } catch (error) {
        console.error('Email Error:', error.message);
    }
};

// @desc Send SMS Notification
const sendSMS = async (to, body) => {
    try {
        // Ensure phone number format (E.164)
        if (!to) return;

        await client.messages.create({
            body,
            from: process.env.TWILIO_PHONE_NUMBER,
            to
        });
        console.log(`📱 SMS sent to ${to}`);
    } catch (error) {
        console.error('SMS Error:', error.message);
    }
};

// @desc Send Order Confirmation
const sendOrderConfirmation = async (order, user) => {
    const subject = `Order Confirmed - #${order._id}`;
    const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h1 style="color: #4f46e5;">Thank you for your order!</h1>
            <p>Hi ${user.name},</p>
            <p>We're getting your order ready to be shipped. We will notify you when it has been sent.</p>
            
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Order ID:</strong> #${order._id}</p>
                <p><strong>Total Amount:</strong> ₹${order.totalPrice}</p>
            </div>

            <a href="${process.env.CLIENT_URL}/order/${order._id}" style="background: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Order</a>
        </div>
    `;

    await sendEmail(user.email, subject, html);
    if (user.phone) {
        await sendSMS(user.phone, `Krishna Agency: Order #${order._id} confirmed! Total: ₹${order.totalPrice}. Thanks for shopping with us.`);
    }
};

// @desc Send Status Update
const sendStatusUpdate = async (order, user) => {
    const subject = `Order Update - #${order._id}`;
    const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #4f46e5;">Your order status has changed</h2>
            <p>Hi ${user.name},</p>
            <p>Your order <strong>#${order._id}</strong> is now <strong>${order.orderStatus}</strong>.</p>
            
            <br/>
            <a href="${process.env.CLIENT_URL}/order/${order._id}" style="background: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Track Order</a>
        </div>
    `;

    await sendEmail(user.email, subject, html);
    if (user.phone) {
        await sendSMS(user.phone, `Krishna Agency: Your order #${order._id} is now ${order.orderStatus}. Track here: ${process.env.CLIENT_URL}/order/${order._id}`);
    }
};

// @desc Send Promotional Offer
const sendPromotionalOffer = async (users, offerTitle, offerDescription, link) => {
    for (const user of users) {
        if (!user.promotionalOptIn) continue;

        const subject = `Exclusive Offer: ${offerTitle}`;
        const html = `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                <h1 style="color: #ec4899;">${offerTitle}</h1>
                <p>Hi ${user.name},</p>
                <p>${offerDescription}</p>
                <br/>
                <a href="${link}" style="background: #ec4899; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Claim Offer</a>
                <p style="font-size: 0.8rem; margin-top: 20px; color: #888;">You are receiving this because you opted into our promotional alerts.</p>
            </div>
        `;

        await sendEmail(user.email, subject, html);
        // Optional: Send SMS for high priority offers
        // if (user.phone) await sendSMS(user.phone, `Krishna Agency: ${offerTitle}! Check your email or visit ${link}`);
    }
};

// @desc Send Price Drop Alert
const sendPriceDropAlert = async (user, product, newPrice) => {
    const subject = `Price Drop Alert: ${product.name} is now ₹${newPrice}!`;
    const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #10b981;">Price Drop Alert!</h2>
            <p>Good news, ${user.name}!</p>
            <p>An item you're watching, <strong>${product.name}</strong>, has dropped in price.</p>
            <p><strong>New Price: ₹${newPrice}</strong></p>
            <br/>
            <div style="display: flex; gap: 20px; align-items: center;">
                <img src="${product.image}" alt="${product.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
                <a href="${process.env.CLIENT_URL}/product/${product._id}" style="background: #10b981; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Buy Now</a>
            </div>
        </div>
    `;

    await sendEmail(user.email, subject, html);
    if (user.phone) {
        await sendSMS(user.phone, `Price Drop! ${product.name} is now only ₹${newPrice}. Grab it here: ${process.env.CLIENT_URL}/product/${product._id}`);
    }
};

module.exports = {
    sendOrderConfirmation,
    sendStatusUpdate,
    sendPromotionalOffer,
    sendPriceDropAlert,
    sendEmail,
    sendSMS
};
