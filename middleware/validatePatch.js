const validatePatch = (req, res, next) => {
    const data = req.body;

    if (Object.keys(data).length === 0) {
        return res.status(400).json({
            message: "Please provide some data"
        });
    }

    if (data.age !== undefined && data.age <= 0) {
        return res.status(400).json({
            message: "Age must be positive"
        });
    }

    if (data.email !== undefined &&
        (!data.email.includes("@") || !data.email.includes("."))) {
        return res.status(400).json({
            message: "Invalid email"
        });
    }

    next();
};

module.exports = validatePatch;