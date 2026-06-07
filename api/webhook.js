export default async function handler(req, res) {
  try {
    const body = req.body

    const botToken = process.env.BOT_TOKEN
    const chatId = process.env.CHAT_ID

    const text =
      typeof body === "string"
        ? body
        : JSON.stringify(body, null, 2)

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text
      })
    })

    res.status(200).json({ ok: true })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
