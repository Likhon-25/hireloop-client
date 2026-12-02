const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export async function getApplicationCount(userId: string) {
  const response = await fetch(
    `${BASE_URL}/payments.checkout-verify?userId=${userId}`, {
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify({sessionId: userId}),
    }
  );
  return response.json();
}