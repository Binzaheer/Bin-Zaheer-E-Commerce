import User from "@/models/User";
import connectDB from '../../../../middleware/mongoose';
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import n from '../../../../public/Images/logo.png'

export async function POST(req) {
  await connectDB();
  const { email } = await req.json();

  const user = await User.findOne({ email });
  if (!user) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  const token = jwt.sign(
  { id: user._id },
  process.env.SECRET_KEY, // single secret
  { expiresIn: "15m" }   // 15 minutes
);

user.resetToken = token;
user.resetTokenExpire = Date.now() + 15 * 60 * 1000;
await user.save();


  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password/${token}`;

  await transporter.sendMail({
    from: `"BIN ZAHEER E-COMMERCE" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: "Reset Your Password",
    html: `
    <img alt="blabla" src="../../../../public/Images/logo.png" align="middle"/><br/><br/>
bla bla:<%Password%><br /><br />
</body>

  <div style="font-family: Arial; max-width:600px; margin:auto; padding:20px">
    <h2 style="color:#4f46e5">Reset Your Password</h2>
    <p>Hello,</p>
    <p>You requested to reset your password. Click the button below:</p>

    <a href="${resetLink}"
      style="
        display:inline-block;
        padding:12px 20px;
        background:#4f46e5;
        color:#fff;
        text-decoration:none;
        border-radius:5px;
        margin:20px 0;
      ">
      Reset Password
    </a>

    <p>This link will expire in <b>15 minutes</b>.</p>
    <p>If you didn’t request this, please ignore this email.</p>

    <hr />
    <p style="font-size:12px;color:#777">
      © ${new Date().getFullYear()} BIN-ZAHEER E-COMMERCE
    </p>
  </div>`,
  });

  return Response.json({ message: "Reset email sent" });
}
