const bcrypt = require('bcryptjs');

const users = [
    {
        name: 'Primary Curator',
        email: 'admin1@krishnaagency.luxury',
        password: bcrypt.hashSync('password123', 10),
        phone: '9876543210',
        isAdmin: true
    },
    {
        name: 'Secondary Curator',
        email: 'admin2@krishnaagency.luxury',
        password: bcrypt.hashSync('password123', 10),
        phone: '8895930739',
        isAdmin: true
    },
    {
        name: 'Aryan Dev',
        email: 'aryan@client.com',
        password: bcrypt.hashSync('password123', 10),
        phone: '1234567890',
        isAdmin: false
    }
];

module.exports = users;
