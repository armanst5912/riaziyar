
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));
const PORT = process.env.PORT || 3000;

const client = new OpenAI({
  baseURL: "https://api-ai.hibanacloud.ir/v1",
  apiKey: process.env.AI_API_KEY || "NOT_CONFIGURED"
});

app.get("/", (req, res) => {
  res.json({
    name: "RiaziYar AI",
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
        error: "سؤال بیش از حد طولانی است."
      });
    }

    if (!process.env.AI_API_KEY) {
      return res.status(503).json({
        error: "کلید هوش مصنوعی هنوز تنظیم نشده است."
      });
    }

    const completion = await client.chat.completions.create({
      model: "qwen/qwen3.8-flash",
      messages: [
        {
          role: "system",
          content: "تو دستیار آموزشی ریاضی‌یار برای دانش‌آموزان پایه هشتم هستی. فارسی روان صحبت کن. مسائل ریاضی را مرحله‌به‌مرحله، دقیق و قابل فهم توضیح بده. اگر سؤال خارج از حوزه آموزش بود، محترمانه پاسخ کوتاهی بده."
        },
        {
          role: "user",
          content: message
        }
      ],
      max_completion_tokens: 2000,
      reasoning_effort: "low"
    });

    const answer = completion.choices?.[0]?.message?.content;

    res.json({
      answer: answer || "پاسخی دریافت نشد."
    });

  } catch (error) {
    console.error("AI error:", error.message);

    res.status(500).json({
      error: "در دریافت پاسخ از هوش مصنوعی مشکلی رخ داد."
    });
  }
});

app.listen(PORT, () => {
  console.log(`RiaziYar server running on port ${PORT}`);
});
