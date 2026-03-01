module.exports = {
  secretKey: process.env.JWT_SECRET || 'default-secret-key-change-in-production',
  localDB: process.env.MONGODB_URI || 'mongodb://localhost/realestatedb',
  publicKey: process.env.PUBLIC_KEY || 'default-public-key-change-in-production',
}