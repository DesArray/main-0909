import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Карта образовательного пути | Мехатроника и робототехника",
  description: "Интерактивный граф дисциплин и карьерных маршрутов для абитуриентов мехатроники и робототехники."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
