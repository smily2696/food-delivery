import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.json({ success: false, message: "not authorised login again" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded.id;

        next();
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "authorised problem" });
    }
};

export default authMiddleware;