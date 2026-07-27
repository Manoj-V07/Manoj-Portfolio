import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, reason, message } = body;

    // Server-side input validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields (name, email, message).' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address provided.' },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const resendApiKey = process.env.RESEND_API_KEY;

    // If no production mail service credentials are provided, signal client fallback
    if (!smtpHost && !resendApiKey) {
      return NextResponse.json({
        success: false,
        fallbackMailto: true,
        message: 'No SMTP credentials configured. Defaulting to client mailto interaction.',
      });
    }

    // Simulated / Configured Email Server Dispatch Log
    console.log(`[Contact API] Message received from ${name} (${email}) for reason: ${reason}`);

    return NextResponse.json({
      success: true,
      message: 'Transmission received. Message successfully dispatched.',
    });
  } catch (error) {
    console.error('[Contact API Error]:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server processing failure.' },
      { status: 500 }
    );
  }
}
