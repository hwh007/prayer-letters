import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getPool } from './sql.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

app.get('/api/prayer-letters/:year/:month', async (req, res) => {
  const year = Number(req.params.year);
  const month = Number(req.params.month);

  if (!Number.isInteger(year) || !Number.isInteger(month)) {
    return res.status(400).json({ message: 'year/month 格式錯誤' });
  }

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('year', year)
      .input('month', month)
      .query(`
        SELECT TOP (1)
          Id,
          [Year],
          [Month],
          Title,
          HtmlContent,
          Author,
          PublishedAt
        FROM PrayerLetters
        WHERE [Year] = @year AND [Month] = @month
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: '找不到該月份代禱信' });
    }

    const row = result.recordset[0];

    return res.json({
      id: row.Id,
      year: row.Year,
      month: row.Month,
      title: row.Title,
      htmlContent: row.HtmlContent,
      author: row.Author,
      publishedAt: row.PublishedAt
    });
  } catch (error) {
    return res.status(500).json({ message: '資料庫讀取失敗', detail: String(error) });
  }
});

app.listen(port, () => {
  console.log(`Prayer letters API is running on http://localhost:${port}`);
});
