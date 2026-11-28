const ProfileModel = require('../model/ProfileModel');

const getAllProfiles = async (req, res) => {
    try {
        const profiles = await ProfileModel.find();
        res.render('dashboard', { uname: req.session.uname, profiles });
    } catch (error) {
        console.log(error);
    }
};

const createForm = (req, res) => {
    res.render('create', { errors: [] });
};

const addProfile = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        await ProfileModel.create({ name, email, age });
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
    }
};

const editForm = async (req, res) => {
    try {
        const profile = await ProfileModel.findById(req.params.id);
        res.render('edit', { profile, errors: [] });
    } catch (error) {
        console.log(error);
    }
};

const updateProfile = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        await ProfileModel.findByIdAndUpdate(req.params.id, { name, email, age });
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
    }
};

const deleteProfile = async (req, res) => {
    try {
        await ProfileModel.findByIdAndDelete(req.params.id);
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
    }
};

module.exports = { getAllProfiles, createForm, addProfile, editForm, updateProfile, deleteProfile };