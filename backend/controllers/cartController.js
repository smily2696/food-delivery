import userModel from "../models/userModel.js";

//add to items to user cart
const addToCart = async (req, res) => {
    try {
        if (!req.body || !req.body.itemId) {
            return res.json({ success: false, message: "itemId is required" });
        }

        let userData = await userModel.findById(req.user);

        if (!userData) {
            return res.json({ success: false, message: "user not found" });
        }

        let cartData = userData.cartData || {};

        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId] += 1;
        }

        await userModel.findByIdAndUpdate(req.user, { cartData });

        res.json({ success: true, message: "added to cart" });

    } catch (error) {
        console.log("ERROR:", error.message);
        res.status(500).json({ success: false, message: "cart item not added" });
    }
};

//remove items from user cart
const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.user);

        if (!userData) {
            return res.json({ success: false, message: "user not found" });
        }

        let cartData = userData.cartData || {};

        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1;

            if (cartData[req.body.itemId] === 0) {
                delete cartData[req.body.itemId];
            }
        }

        await userModel.findByIdAndUpdate(req.user, { cartData });

        res.json({ success: true, message: "removed from cart" });

    } catch (error) {
        console.log("ERROR:", error.message);
        res.status(500).json({ success: false, message: "cart item not removed" });
    }
};

//fetch user cart items
const getCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.user);

        if (!userData) {
            return res.json({ success: false, message: "user not found" });
        }

        let cartData = userData.cartData || {};

        res.json({ success: true, cartData });

    } catch (error) {
        console.log("ERROR:", error.message);
        res.status(500).json({ success: false, message: "cart item is not getting" });
    }
};

export { addToCart, removeFromCart, getCart };