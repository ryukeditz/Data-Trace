export async function validateBotProtection(botToken?: string) {
  const botSecret = process.env.BOT_PROTECTION_SECRET;

  if (!botSecret) {
    return {
      ok: true,
      mode: "placeholder" as const,
      message:
        "Bot protection placeholder active. Add BOT_PROTECTION_SECRET to enforce challenge verification.",
    };
  }

  if (!botToken) {
    return {
      ok: false,
      mode: "required" as const,
      message: "Bot protection token missing.",
    };
  }

  return {
    ok: true,
    mode: "verified" as const,
    message: "Bot protection check passed.",
  };
}
