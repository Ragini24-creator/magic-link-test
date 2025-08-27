import express from "express";
import dotenv from "dotenv";
import { createMagicLink, magicLinkMiddleware } from "@ragini/magic-link";
const app = express();
app.use(express.json());
dotenv.config();
const SECRET = process.env.SECRET;
const BASE_URL = process.env.BASE_URL;
// Route to generate magic link
app.post("/create", (req, res) => {
    const email = req.body.email;
    if (!email) {
        return res.status(400).json({ error: "Email query param is required" });
    }
    const link = createMagicLink(email, {
        secret: SECRET,
        baseUrl: BASE_URL
    });
    res.send(`Magic link: <a href="${link}">${link}</a>`);
});
// Route protected by magic link middleware
app.get("/auth", magicLinkMiddleware(SECRET), (req, res) => {
    res.send(`Welcome ${req.magicUser}`);
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
//# sourceMappingURL=index.js.map