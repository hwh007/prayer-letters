CREATE TABLE PrayerLetters (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  [Year] INT NOT NULL,
  [Month] INT NOT NULL,
  Title NVARCHAR(200) NOT NULL,
  HtmlContent NVARCHAR(MAX) NOT NULL,
  Author NVARCHAR(100) NULL,
  PublishedAt DATETIME2 NULL
);

INSERT INTO PrayerLetters ([Year], [Month], Title, HtmlContent, Author, PublishedAt)
VALUES (
  2026,
  2,
  N'2026 年 2 月代禱信',
  N'<h2>親愛的代禱同工：願您平安！</h2><p>感謝您的代禱，114學年度上學期已結束，請為寒假學生與同工禱告。</p><ul><li>3/20 Reset人生研經特會招生</li><li>4/8 一日神學生體驗營</li><li>4/15-18 全球客福大會與短宣籌款</li></ul>',
  N'温永生',
  '2026-02-01'
);
