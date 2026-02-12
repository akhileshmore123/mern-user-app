import User from "../models/User.js";
import { Parser } from "json2csv";

// ✅ CREATE USER
export const createUser = async (req, res) => {
    try {
        const userData = {
            ...req.body,
            profile: req.file ? req.file.filename : null
        };

        const user = await User.create(userData);

        res.status(201).json(user);

    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ message: errors.join(', ') });
        }
        
        // Handle duplicate key errors
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            return res.status(400).json({ message: `${field} already exists` });
        }

        res.status(500).json({ message: error.message });
    }
};


// ✅ GET USERS WITH PAGINATION
export const getUsers = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 5;
        const skip = (page - 1) * limit;

        const users = await User.find()
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const total = await User.countDocuments();

        res.json({
            users,
            totalPages: Math.ceil(total / limit),
            currentPage: page
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ SEARCH USER
export const searchUsers = async (req, res) => {
    try {
        const keyword = req.query.keyword;

        // If keyword is an ObjectId (for edit/view), search by ID
        if (keyword && keyword.match(/^[0-9a-fA-F]{24}$/)) {
            const user = await User.findById(keyword);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.json([user]);
        }

        // Otherwise search by text fields
        const users = await User.find({
            $or: [
                { firstName: { $regex: keyword, $options: "i" } },
                { lastName: { $regex: keyword, $options: "i" } },
                { email: { $regex: keyword, $options: "i" } },
                { location: { $regex: keyword, $options: "i" } }
            ]
        });

        res.json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ UPDATE USER
export const updateUser = async (req, res) => {
    try {
        console.log('Update request body:', req.body);
        console.log('Update file:', req.file);

        const userData = {
            ...req.body,
            profile: req.file ? req.file.filename : undefined
        };

        console.log('User data to update:', userData);

        const user = await User.findByIdAndUpdate(
            req.params.id,
            userData,
            { new: true }
        );

        console.log('Updated user:', user);

        res.json(user);

    } catch (error) {
        console.error('Update error:', error);
        res.status(500).json({ message: error.message });
    }
};

// ✅ DELETE USER
export const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ EXPORT CSV
export const exportCSV = async (req, res) => {
    try {
        const users = await User.find();

        const fields = [
            "firstName",
            "lastName",
            "email",
            "mobile",
            "gender",
            "status",
            "location"
        ];

        const json2csv = new Parser({ fields });
        const csv = json2csv.parse(users);

        res.header("Content-Type", "text/csv");
        res.attachment("users.csv");
        res.send(csv);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
