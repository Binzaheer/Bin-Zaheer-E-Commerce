import User from '../../../models/User';
import connectDB from '../../../middleware/mongoose';
import { jwtDecode } from 'jwt-decode';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    await connectDB();

    const { token, name, phone, pincode, address } = await req.json();

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const decoded = jwtDecode(token);

    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // ✅ update same user
    user.name = name;
    user.phone = phone;
    user.pincode = pincode;
    user.address = address;

    await user.save();

    return NextResponse.json(
      { success: true, message: 'Address updated successfully', updatedPhone: user.phone, user },
      { status: 200 }
      
    );

  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
