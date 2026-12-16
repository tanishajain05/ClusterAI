import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import User from "../models/user.model.js"

export const login = async (req, res) => {
    try {
        const { token } = req.body

        // Verify Firebase token
        const decoded = await getAuth(app).verifyIdToken(token)

        // Find or create user — field is firebaseUid (matches schema)
        let user = await User.findOne({ firebaseUid: decoded.uid })

        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid,
                email: decoded.email,
                name: decoded.name,
                avatar: decoded.picture,
            })
        }

        // Set session cookie
        const sessionId = crypto.randomUUID()
        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        return res.status(200).json(user)

    } catch (error) {
        console.error("Login error:", error)
        return res.status(500).json({ message: `Login error ${error.message}` })
    }
}
