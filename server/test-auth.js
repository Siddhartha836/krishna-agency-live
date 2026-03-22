// Test Authentication System
// Run with: node test-auth.js

const axios = require('axios');

const API_URL = 'http://localhost:5000/api/auth';

const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

const log = {
    success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
    error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
    info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
    warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
    section: (msg) => console.log(`\n${colors.cyan}${'='.repeat(50)}\n${msg}\n${'='.repeat(50)}${colors.reset}\n`)
};

async function testEmailPasswordRegister() {
    log.section('Test 1: Email/Password Registration');
    try {
        const response = await axios.post(`${API_URL}/register`, {
            name: 'Test User',
            email: `test${Date.now()}@example.com`,
            password: 'password123'
        });

        log.success('Registration successful');
        log.info(`User ID: ${response.data._id}`);
        log.info(`Token: ${response.data.token.substring(0, 20)}...`);
        return response.data;
    } catch (error) {
        log.error(`Registration failed: ${error.response?.data?.message || error.message}`);
        return null;
    }
}

async function testEmailPasswordLogin(email, password) {
    log.section('Test 2: Email/Password Login');
    try {
        const response = await axios.post(`${API_URL}/login`, {
            email,
            password
        });

        log.success('Login successful');
        log.info(`User: ${response.data.name}`);
        log.info(`Email: ${response.data.email}`);
        return response.data;
    } catch (error) {
        log.error(`Login failed: ${error.response?.data?.message || error.message}`);
        return null;
    }
}

async function testSendEmailOTP() {
    log.section('Test 3: Send Email OTP');
    try {
        const testEmail = `test${Date.now()}@example.com`;
        const response = await axios.post(`${API_URL}/send-otp`, {
            identifier: testEmail,
            type: 'email',
            purpose: 'register'
        });

        log.success('OTP sent successfully');
        log.info(`Message: ${response.data.message}`);
        if (response.data.otp) {
            log.warn(`Dev Mode OTP: ${response.data.otp}`);
            return { email: testEmail, otp: response.data.otp };
        }
        return { email: testEmail };
    } catch (error) {
        log.error(`Send OTP failed: ${error.response?.data?.message || error.message}`);
        return null;
    }
}

async function testVerifyOTP(identifier, otp) {
    log.section('Test 4: Verify OTP');
    try {
        const response = await axios.post(`${API_URL}/verify-otp`, {
            identifier,
            otp,
            name: 'OTP Test User'
        });

        log.success('OTP verification successful');
        log.info(`User: ${response.data.name}`);
        log.info(`Email: ${response.data.email}`);
        return response.data;
    } catch (error) {
        log.error(`OTP verification failed: ${error.response?.data?.message || error.message}`);
        return null;
    }
}

async function testSendPhoneOTP() {
    log.section('Test 5: Send Phone OTP');
    try {
        const testPhone = `+1${Date.now().toString().substring(3, 13)}`;
        const response = await axios.post(`${API_URL}/send-otp`, {
            identifier: testPhone,
            type: 'phone',
            purpose: 'register'
        });

        log.success('Phone OTP sent successfully');
        log.info(`Message: ${response.data.message}`);
        if (response.data.otp) {
            log.warn(`Dev Mode OTP: ${response.data.otp}`);
            return { phone: testPhone, otp: response.data.otp };
        }
        return { phone: testPhone };
    } catch (error) {
        log.error(`Send Phone OTP failed: ${error.response?.data?.message || error.message}`);
        return null;
    }
}

async function runAllTests() {
    console.log(`\n${colors.cyan}╔${'═'.repeat(60)}╗`);
    console.log(`║${' '.repeat(15)}AUTHENTICATION SYSTEM TESTS${' '.repeat(17)}║`);
    console.log(`╚${'═'.repeat(60)}╝${colors.reset}\n`);

    log.info('Starting authentication tests...');
    log.warn('Make sure the server is running on http://localhost:5000\n');

    // Test 1: Register
    const user = await testEmailPasswordRegister();
    if (!user) {
        log.error('Cannot proceed with login test - registration failed');
    } else {
        // Test 2: Login
        await testEmailPasswordLogin(user.email, 'password123');
    }

    // Test 3 & 4: Email OTP
    const emailOTP = await testSendEmailOTP();
    if (emailOTP && emailOTP.otp) {
        await testVerifyOTP(emailOTP.email, emailOTP.otp);
    }

    // Test 5: Phone OTP
    await testSendPhoneOTP();

    // Summary
    log.section('Test Summary');
    log.info('All basic tests completed!');
    log.info('Check the results above for any failures.');
    log.warn('\nNote: Google OAuth cannot be tested via script.');
    log.warn('Please test Google login manually in the browser at:');
    log.info('http://localhost:5173/login\n');
}

// Run tests
runAllTests().catch(error => {
    log.error(`Test suite failed: ${error.message}`);
    process.exit(1);
});
