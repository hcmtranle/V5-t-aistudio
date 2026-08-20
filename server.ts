import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API route for AI timetable analysis and optimization
  app.post("/api/ai-schedule-assist", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "Chưa cấu hình GEMINI_API_KEY trong hệ thống.",
        });
      }

      const { prompt, schoolInfo, classes, teachers, subjects, scheduleSlots, conflicts } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `
Bạn là chuyên gia cố vấn xếp thời khóa biểu tiểu học Việt Nam.
Trường: ${schoolInfo?.name || "Tiểu học Nguyễn An Khương"}, Năm học: ${schoolInfo?.year || "2025-2026"}.
Nhiệm vụ của bạn:
1. Phân tích lịch dạy và các xung đột (conflicts).
2. Đưa ra giải thích ngắn gọn bằng tiếng Việt.
3. Nếu người dùng yêu cầu sửa lỗi (fix) hoặc hoán đổi (swap), hãy sinh ra danh sách các hành động sửa lỗi ('actions').

TRẢ VỀ ĐÚNG ĐỊNH DẠNG JSON NHƯ SAU:
{
  "text": "Câu trả lời của bạn, giải thích lỗi và các bước khắc phục (định dạng Markdown).",
  "actions": [
    {
       "type": "update",
       "classId": "id_lớp_học",
       "day": 2, // Thứ 2 đến Thứ 6
       "period": 3, // Tiết 1 đến 8
       "subjectId": "id_môn_học",
       "teacherId": "id_giáo_viên"
    }
  ]
}
Chỉ bao gồm mảng 'actions' nếu bạn có gợi ý thay đổi cụ thể. Nếu muốn xóa 1 tiết (biến thành tự học), hãy để subjectId = "" và teacherId = "".
`;

      const userContent = `
Yêu cầu của người dùng: ${prompt}

Thông tin hiện tại:
- Số lớp: ${classes?.length || 0}
- Số giáo viên: ${teachers?.length || 0}
- Số xung đột hiện tại: ${conflicts?.length || 0}
${conflicts && conflicts.length > 0 ? `Chi tiết xung đột: ${JSON.stringify(conflicts.slice(0, 10))}` : "Hiện tại không có xung đột nghiêm trọng."}

Dữ liệu môn học: ${JSON.stringify(subjects.map((s: any) => ({id: s.id, name: s.name})))}

Hãy giúp tôi giải quyết hoặc đưa ra lời khuyên tối ưu nhất (Trả về JSON format).
`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: userContent }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.2,
          responseMimeType: "application/json",
        }
      });

      let responseData;
      try {
        responseData = JSON.parse(response.text || "{}");
      } catch (e) {
        responseData = { text: response.text };
      }

      res.json(responseData);
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: err.message || "Lỗi khi kết nối với AI Gemini." });
    }
  });

  // Proxy endpoint to pull data from Google Apps Script Web App without CORS
  app.post("/api/sync-sheet/pull", async (req, res) => {
    try {
      const { url } = req.body;
      const targetUrl =
        url?.trim() ||
        "https://script.google.com/macros/s/AKfycbxWMQxO3A9W_Z2jMO_AhknaR8qXDLR800rxb8Uy589bspXGSyh28uhi6L1Dd8xzeFk/exec";

      const response = await fetch(targetUrl, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        redirect: "follow",
      });

      const text = await response.text();
      if (
        text.includes("<!DOCTYPE") ||
        text.includes("<html") ||
        text.includes("accounts.google.com") ||
        text.includes("ServiceLogin")
      ) {
        return res.json({
          success: false,
          needsAnyonePermission: true,
          message:
            'Lỗi xác thực Google: Web App chưa được mở quyền "Anyone" (Bất kỳ ai). Thầy hãy vào Apps Script > Deploy > Manage deployments > Sửa Who has access thành "Anyone" > Deploy là xong!',
        });
      }

      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        return res.json({
          success: false,
          message: `Dữ liệu từ Google trả về không phải định dạng JSON: ${text.substring(0, 150)}`,
        });
      }

      return res.json({
        success: true,
        message: `Đã kết nối và lấy dữ liệu thành công (${data.teachers?.length || 0} GV, ${data.classes?.length || 0} Lớp)!`,
        ...data,
      });
    } catch (err: any) {
      console.error("Server proxy pull error:", err);
      return res.status(500).json({
        success: false,
        message: `Lỗi kết nối từ máy chủ đến Google Sheet: ${err.message}`,
      });
    }
  });

  // Proxy endpoint to push data to Google Apps Script Web App without CORS
  app.post("/api/sync-sheet/push", async (req, res) => {
    try {
      const { url, payload } = req.body;
      const targetUrl =
        url?.trim() ||
        "https://script.google.com/macros/s/AKfycbxWMQxO3A9W_Z2jMO_AhknaR8qXDLR800rxb8Uy589bspXGSyh28uhi6L1Dd8xzeFk/exec";

      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
      });

      const text = await response.text();
      if (
        text.includes("<!DOCTYPE") ||
        text.includes("<html") ||
        text.includes("accounts.google.com") ||
        text.includes("ServiceLogin")
      ) {
        return res.json({
          success: false,
          needsAnyonePermission: true,
          message:
            'Lỗi xác thực Google: Web App chưa được mở quyền "Anyone" (Bất kỳ ai). Thầy hãy vào Apps Script > Deploy > Manage deployments > Sửa Who has access thành "Anyone" > Deploy để hoàn tất.',
        });
      }

      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        data = { status: "success", message: "Đã gửi dữ liệu lên Google Sheets thành công!" };
      }

      return res.json({
        success: true,
        message: data.message || "Đã đẩy và cập nhật thành công dữ liệu lên Google Sheets!",
        ...data,
      });
    } catch (err: any) {
      console.error("Server proxy push error:", err);
      return res.status(500).json({
        success: false,
        message: `Lỗi kết nối từ máy chủ đến Google Sheet: ${err.message}`,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
