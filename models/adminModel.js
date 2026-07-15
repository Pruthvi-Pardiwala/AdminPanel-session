const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

// Base URL path for avatars — matches the folder that already exists
// under public/assets/images/avtar/admin in the frontend.
const imagePath = '/assets/images/avtar/admin';

const adminSchema = new mongoose.Schema(
  {
    fname: { type: String, required: true },
    lname: { type: String, required: true },
    uname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Kept as String (not Date) so it round-trips cleanly through the
    // <input type="date"> fields in add-admin.ejs / edit-admin.ejs.
    dob: { type: String },
    // Kept as String (not Number) so leading zeros / formatting aren't lost.
    mobile: { type: String },
    gender: { type: String },
    hobby: [{ type: String }],
    city: { type: String },
    role: { type: String },
    address: { type: String },
    avatar: { type: String },
    bio: { type: String },
  },
  { timestamps: true }
);

// Multer disk storage config — saves uploaded avatars into
// public/assets/images/avtar/admin, filename = fieldname-timestamp.ext
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'public', imagePath));
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  },
});

adminSchema.statics.uploadImage = multer({ storage }).single('avatar');
adminSchema.statics.imagePath = imagePath;

module.exports = mongoose.model('Admin', adminSchema);
