const validateStudent = (req, res, next) => {
    console.log("VALIDATION MIDDLEWARE RUNNING");
const { name, email, age, course } = req.body;

if (!name || !email || !age || !course) {
    return res.status(400).json({
        message: "All fields are required"
    });
}

if (!email.includes("@") || !email.includes(".")) {
    return res.status(400).json({
        message: "Invalid email"
    });
}

if (age <= 0) {
    return res.status(400).json({
        message: "Age must be positive"
    });
}

next();

};

module.exports = validateStudent;