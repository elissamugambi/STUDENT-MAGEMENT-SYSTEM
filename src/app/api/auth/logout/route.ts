import { NextRequest, NextResponse } from 'next/server';

export async function POST(_request: NextRequest) {
  try {
    // Clear authentication cookies/tokens
    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });

    // Clear any auth cookies if using them
    response.cookies.delete('auth');
    response.cookies.delete('authToken');

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
