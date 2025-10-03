import { Admin } from "../Model/adminModel.js"

export const addAdmin = (req, res) => {
    console.log(req.body)
    const adminName = req.body.username
    const emailId = req.body.email
    const password = req.body.password
    Admin.insertOne({
        adminName: adminName,
        emailId: emailId,
        password: password
    })
}


export const LoginAdmin = async (req, res) => {
    try {
        const email = req.body.Email;
        const password = req.body.password;

        const check = await Admin.findOne({
            $and: [
                { emailId: email },
                { password: password }
            ]
        });

        if (!check) {
            return res.json({ status: false });
        }

        res.json({ status: true, message: check });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ status: false, error: "Internal server error" });
    }
};
