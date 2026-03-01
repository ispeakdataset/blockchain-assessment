const jwt = require("jsonwebtoken");

var secretKey = require("../config/config").secretKey;

// Note: Using HS256 (symmetric) algorithm since secretKey is a shared secret.
// For RS256 (asymmetric), use a private key for signing and public key for verification.
jwt.sign(
  { foo: "bar" },
  secretKey,
  { algorithm: "HS256" },
  function (err, token) {
    if (err) {
      console.error("JWT sign error:", err);
    } else {
      console.log("JWT token created successfully");
    }
  },
);
