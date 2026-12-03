
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    name: "RiaziYar AI Server",
    status: "online"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "لطفاً سؤال خود را وارد کنید."
      });
    }

    if (message.length > 3000) {
      return res.status(400).json({
        error: "متن سؤال بیش از حد طولانی است."
      });
    }

    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL;
    const model = process.env.AI_MODEL;

    if (!apiKey || !apiUrl || !model) {
      return res.status(503).json({
        error: "سرویس هوش مصنوعی هنوز تنظیم نشده است."
      });
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: "تو دستیار آموزشی ریاضی‌یار برای دانش‌آموزان پایه هشتم هستی. فارسی روان صحبت کن، مسائل ریاضی را مرحله‌به‌مرحله توضیح بده و پاسخ‌ها را آموزشی و قابل فهم ارائه کن."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    if (!response.ok) {
      return res.status(502).json({
        error: "ارتباط با سرویس هوش مصنوعی برقرار نشد."
      });
    }

    const data = await response.json();

    res.json({
      answer: data.choices?.[0]?.message?.content || "پاسخی دریافت نشد."
    });

  } catch (error) {
    res.status(500).json({
      error: "خطای داخلی سرور رخ داد."
    });
  }
});

app.listen(PORT, () => {
  console.log(`RiaziYar server running on port ${PORT}`);
});
