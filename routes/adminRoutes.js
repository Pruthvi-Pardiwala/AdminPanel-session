const express = require('express');
const router = express.Router();

const passport = require('passport');

const adminController = require('../controller/adminController');
const Admin = require('../models/adminModel');
const auth = require('../config/auth');

router.get('/', auth.checkAuth, adminController.dashboardPage);

// ---- Auth pages (checkLogin bounces already-authenticated users home) ----
router.get('/signup', auth.checkLogin, adminController.signupPage);
router.post('/register', adminController.registerPage);

router.get('/login', auth.checkLogin, adminController.loginPage);
router.post(
  '/login',
  passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/login',
  })
);

router.get('/logout', auth.checkAuth, adminController.logout);

// ---- Authenticated routes ----
router.get('/add-admin', auth.checkAuth, adminController.addAdminPage);
router.post('/add-admin', auth.checkAuth, Admin.uploadImage, adminController.insertAdmin);

router.get('/view-admin', auth.checkAuth, adminController.viewAdminPage);

router.get('/edit-admin/:id', auth.checkAuth, adminController.editAdminPage);
router.post('/update-admin/:id', auth.checkAuth, Admin.uploadImage, adminController.updateAdmin);

router.get('/delete-admin/:id', auth.checkAuth, adminController.deleteAdmin);

module.exports = router;
