const express = require('express');
const { registerForm, register, loginForm, login, logout } =
 require('../controller/authController');
const { getAllProfiles, createForm, addProfile, editForm, updateProfile, deleteProfile } = 
require('../controller/profileController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.get('/', registerForm);
router.post('/register', register);
router.get('/login', loginForm);
router.post('/login', login);

router.get('/dashboard', isAuthenticated, getAllProfiles);
router.get('/logout', isAuthenticated, logout);

router.get('/users/create', isAuthenticated, createForm);
router.post('/users/create', isAuthenticated, addProfile);

router.get('/users/edit/:id', isAuthenticated, editForm);
router.post('/users/edit/:id', isAuthenticated, updateProfile);

router.post('/users/delete/:id', isAuthenticated, deleteProfile);

module.exports = router;
