import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock user data - in production, this would come from a database
const ADMIN_USERS = [
  {
    id: 1,
    name: 'Super Admin',
    email: 'admin@school.com',
    password: '$2b$10$NWgCUF4Dyp/iKvTdxEmp9.uciTM68vEP7ogJvBpoij9MkSSz4rXdG', // Admin@123
    role: 'super_admin'
  },
  {
    id: 2,
    name: 'Content Editor',
    email: 'editor@school.com',
    password: '$2b$10$NWgCUF4Dyp/iKvTdxEmp9.uciTM68vEP7ogJvBpoij9MkSSz4rXdG', // Admin@123
    role: 'editor'
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function POST(request: NextRequest) {
  try {
    const { email, password, rememberMe } = await request.json();

    // Find user
    const user = ADMIN_USERS.find(u => u.email === email);
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate JWT token
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    };

    const token = jwt.sign(
      tokenPayload,
      JWT_SECRET,
      { expiresIn: rememberMe ? '30d' : '24h' }
    );

    // Create response
    const response = NextResponse.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

    // Set HTTP-only cookie
    response.cookies.set('adminToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60 // 30 days or 24 hours
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Generate password hash for testing
export async function GET() {
  const password = 'Admin@123';
  const hash = await bcrypt.hash(password, 10);
  return NextResponse.json({ password, hash });
}
