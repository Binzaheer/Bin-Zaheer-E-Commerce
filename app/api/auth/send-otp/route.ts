import connectDB from "@/middleware/mongoose";
import Otp from "@/models/Otp";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return new Response(JSON.stringify({ success: false, error: "All fields required" }), { status: 400 });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    // Save OTP + temp user data in Otp collection
    await Otp.findOneAndUpdate(
  { email },
  { $set: { otp, expiresAt, name, password } }, // 🔑 $set lagao
  {  new: true }
);

console.log('name password aur otp ' + otp, expiresAt, name, password)
    // Send OTP email
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"BIN ZAHEER E-COMMERCE" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP for Signup",
      html: `
      <img alt="blabla" src="../../../../public/Images/logo.png" align="middle"/><br/><br/>
bla bla:<%Password%><br /><br />
</body>
      <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; padding:20px; border:1px solid #e5e7eb; border-radius:8px; background:#f9fafb">
              <h2 style="color:#4f46e5; text-align:center;">Your OTP for Signup</h2>
              <p>Hello,</p>
              <p>You requested to sign up. Use the OTP below to verify your email:</p>
              <div style="text-align:center; margin:20px 0;">
                <span style="
                  display:inline-block;
                  font-size:24px;
                  font-weight:bold;
                  letter-spacing:4px;
                  background:#e0e7ff;
                  color:#1e3a8a;
                  padding:12px 20px;
                  border-radius:8px;
                ">
                  ${otp}
                </span>
              </div>
              <p style="text-align:center; color:#374151;">This OTP will expire in <b>10 minutes</b>.</p>
              <p>If you didn’t request this, please ignore this email.</p>
              <hr style="border:none; border-top:1px solid #e5e7eb; margin:20px 0;"/>
              <p style="font-size:12px;color:#777; text-align:center;">
                © ${new Date().getFullYear()} BIN-ZAHEER E-COMMERCE
              </p>
            </div>`,
    });

    return new Response(JSON.stringify({ success: true, message: "OTP sent" }), { status: 200 });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false, error: "Server error" }), { status: 500 });
  }
}
