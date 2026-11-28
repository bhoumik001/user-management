const bcrypt = require('bcrypt');
const userModel = require('../model/UserModel');

const registerForm = (req, res) => {
    res.render('register', { errors: [] });
};

const register = async (req, res) => {
    try {
        const { uname, email, password } = req.body;
        const hashPassword = await bcrypt.hash(password, 10);
        await userModel.create({ uname, email, password: hashPassword });
        res.redirect('/login');
    } catch (error) {
        console.log(error);
    }
};

const loginForm = (req, res) => {
    res.render('login', { error: null });
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (user && await bcrypt.compare(password, user.password)) {
            req.session.userId = user._id;
            req.session.uname = user.uname;
            res.redirect('/dashboard');
        } else {
            res.render('login', { error: 'Invalid email or password.' });
        }
    } catch (error) {
        console.log(error);
    }
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};

module.exports = { registerForm, register, loginForm, login, logout };