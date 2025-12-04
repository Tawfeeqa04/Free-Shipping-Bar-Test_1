import { authenticate } from "../shopify.server";
import prisma from "../db.server";

  export const loader = async () => {
  // Your GET logic
  const settings = await prisma.shippingBarSettings.findFirst();
  return new Response(JSON.stringify({ success: true, settings }), {
    headers: { "Content-Type": "application/json" },
  });
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request); // authenticate admin if needed
  const data = await request.json();

  try {
    // Example: Save to Prisma
    const updatedSettings = await prisma.shippingBarSettings.upsert({
      where: { id: 1 }, // assuming single record
      update: data,
      create: data,
    });

    return new Response(JSON.stringify({ success: true, settings: updatedSettings }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false, error: err }), { status: 500 });
  }
};


