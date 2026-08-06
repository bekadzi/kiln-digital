export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        { success: false, message: "Missing required fields." },
        { status: 400 }
      );
    }

    // Demo project: no real email is sent — we just acknowledge receipt.
    await new Promise((r) => setTimeout(r, 400));

    return Response.json({
      success: true,
      message: "Message received.",
      data: { name, email, subject, receivedAt: new Date().toISOString() },
    });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
