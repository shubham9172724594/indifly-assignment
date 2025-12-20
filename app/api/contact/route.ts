import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  console.log('hello');
  try {
    const body = await request.json();
    const { name, email, phone, company, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Log the submission (in production, you'd save to database or send email)
    console.log('Contact form submission:', {
      name,
      email,
      phone,
      company,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: 'Form submitted successfully', success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { message: 'Error submitting form', success: false },
      { status: 500 }
    );
  }
}
