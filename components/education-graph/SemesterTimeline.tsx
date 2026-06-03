import { BookOpen, Code2, Cog, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const items = [
  { year: 1, title: "База", text: "Математика, механика, алгоритмы и первое понимание автоматики.", icon: BookOpen },
  { year: 2, title: "Инженерная и программная основа", text: "Код, чертежи, механизмы и теория управления становятся рабочими инструментами.", icon: Code2 },
  { year: 3, title: "Специализированные системы", text: "Кинематика, сервоприводы, микроконтроллеры и ПО соединяются в мехатронику.", icon: Cog },
  { year: 4, title: "Проектирование и мобильные роботы", text: "Навигация, конструкция и системный проект выводят студента на инженерные роли.", icon: Rocket }
];

export function SemesterTimeline() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.year} className="relative overflow-hidden p-5">
            <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-blue-500/10" />
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-5 w-5" /></div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-slate-400">{item.year} курс</p>
            <h3 className="mt-2 text-xl font-black text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </Card>
        );
      })}
    </section>
  );
}
