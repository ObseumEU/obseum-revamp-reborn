import { useLanguage } from "@/contexts/LanguageContext";
import { Clock, TrendingDown, FileCheck2, Users, Package, Calculator, ArrowRight } from "lucide-react";

const stories = [
  { Icon: FileCheck2, industry: "Účetní kancelář · 8 lidí", problem: "Účetní každý měsíc ručně přepisovala 600+ faktur z e-mailu a PDF do systému Pohoda. 3 dny práce každý měsíc.", solution: "AI přečte fakturu, zkontroluje IČO, DPH a splatnost, sama ji zaúčtuje. Účetní jen schvaluje výjimky.", metric: { value: "22 hodin", label: "ušetřených měsíčně" }, extra: "Návratnost za 2 měsíce", tone: "bg-tone-mint text-tone-mint-ink" },
  { Icon: Users, industry: "Realitní makléř · 12 lidí", problem: "Z webu chodilo 40 poptávek denně, 60 % zůstalo bez odpovědi přes noc. Konkurence stíhala dřív.", solution: "AI asistent odpoví do 30 vteřin, zeptá se na lokalitu a rozpočet, předá makléři brief do CRM.", metric: { value: "+38 %", label: "domluvených prohlídek" }, extra: "Reakce z hodin na vteřiny", tone: "bg-tone-blush text-tone-blush-ink" },
  { Icon: Package, industry: "E-shop s nábytkem · 25 lidí", problem: "Zákaznická podpora odpovídala 8 hodin na typové dotazy: doprava, vrácení, dostupnost. Mailbox stále plný.", solution: "AI asistent v chatu i e-mailu zvládne 70 % dotazů sám. Operátor řeší jen reklamace a složité případy.", metric: { value: "−65 %", label: "tiketů na operátora" }, extra: "Čas odpovědi z 6 h na 12 s", tone: "bg-tone-sky text-tone-sky-ink" },
  { Icon: Calculator, industry: "Strojírenská výroba · 80 lidí", problem: "Mistr na ranní směně ručně sbíral data z 5 strojů a posílal e-mailem do kanceláře. 2 hodiny denně.", solution: "Stroje odesílají data automaticky, AI připraví ranní report a upozorní mistra jen na výpadky.", metric: { value: "9 hodin", label: "ušetřených týdně" }, extra: "Méně chyb v evidenci", tone: "bg-tone-sand text-tone-sand-ink" },
  { Icon: TrendingDown, industry: "Personální agentura · 15 lidí", problem: "Recruiteři ručně procházeli 200 životopisů týdně. Polovina vůbec nesplňovala zadání.", solution: "AI předtřídí životopisy podle požadavků, vytáhne klíčové údaje a vytvoří krátký souhrn ke každému kandidátovi.", metric: { value: "14 hodin", label: "ušetřených týdně" }, extra: "3× rychlejší obsazení pozice", tone: "bg-tone-lilac text-tone-lilac-ink" },
  { Icon: Clock, industry: "Právní kancelář · 6 lidí", problem: "Asistentka hledala v archivu starých smluv konkrétní paragrafy. Jeden dotaz = 40 minut hledání.", solution: "AI prohledá tisíce dokumentů během vteřin a vrátí přesnou pasáž s odkazem na zdroj.", metric: { value: "z 40 min", label: "na 4 vteřiny" }, extra: "Bez chyb v citacích", tone: "bg-tone-lime text-tone-lime-ink" },
];

const storiesEn = [
  { industry: "Accounting firm · 8 people", problem: "Every month an accountant manually retyped 600+ invoices from email and PDFs into the accounting system. 3 days of work every month.", solution: "AI reads the invoice, checks the company ID, VAT and due date, and books it on its own. The accountant only approves exceptions.", metric: { value: "22 hours", label: "saved per month" }, extra: "Paid for itself in 2 months" },
  { industry: "Real estate agency · 12 people", problem: "40 website inquiries came in daily, 60% went unanswered overnight. Competitors got there first.", solution: "The AI assistant replies within 30 seconds, asks about location and budget, and passes a brief to the agent in the CRM.", metric: { value: "+38%", label: "more viewings booked" }, extra: "Response from hours to seconds" },
  { industry: "Furniture e-shop · 25 people", problem: "Customer support spent 8 hours answering routine questions: shipping, returns, availability. The inbox was always full.", solution: "The AI assistant in chat and email handles 70% of questions on its own. Operators deal only with complaints and complex cases.", metric: { value: "−65%", label: "tickets per operator" }, extra: "Reply time from 6 h to 12 s" },
  { industry: "Engineering manufacturer · 80 people", problem: "The morning-shift foreman manually collected data from 5 machines and emailed it to the office. 2 hours a day.", solution: "Machines send data automatically, AI prepares the morning report and alerts the foreman only about outages.", metric: { value: "9 hours", label: "saved per week" }, extra: "Fewer record-keeping errors" },
  { industry: "Recruitment agency · 15 people", problem: "Recruiters manually went through 200 CVs a week. Half of them didn't meet the brief at all.", solution: "AI pre-sorts CVs by requirements, pulls out key details and writes a short summary for each candidate.", metric: { value: "14 hours", label: "saved per week" }, extra: "Positions filled 3× faster" },
  { industry: "Law firm · 6 people", problem: "An assistant searched the archive of old contracts for specific clauses. One query = 40 minutes of searching.", solution: "AI searches thousands of documents in seconds and returns the exact passage with a link to the source.", metric: { value: "from 40 min", label: "to 4 seconds" }, extra: "No citation errors" },
];

const Stories = () => {
  const en = useLanguage().language === "en";
  const list = en ? stories.map((s, i) => ({ ...s, ...storiesEn[i] })) : stories;
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-ink/50 mb-3 block">
            {en ? "Real stories" : "Konkrétní příběhy"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tightest text-ink leading-[1.05] mb-5">
            {en ? "What we actually solve in companies" : "Co skutečně řešíme ve firmách"}
          </h2>
          <p className="text-lg text-ink/65 leading-relaxed">
            {en ? "No generic phrases. Real situations from companies like yours — including the time and money saved." : "Žádné obecné fráze. Reálné situace z firem jako je ta vaše — i s ušetřeným časem a penězi."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl">
          {list.map(({ Icon, industry, problem, solution, metric, extra, tone }) => (
            <div
              key={industry}
              className="bg-white rounded-3xl p-7 flex flex-col shadow-soft border border-ink/5 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_hsl(175_60%_8%_/_0.25)] transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-ink/55 font-semibold">
                  {industry}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-ink/45 font-bold mb-1.5">
                  {en ? "Problem" : "Problém"}
                </div>
                <p className="text-sm text-ink/80 leading-relaxed">{problem}</p>
              </div>

              <div className="mb-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-ink/45 font-bold mb-1.5">
                  {en ? "What we did" : "Co jsme udělali"}
                </div>
                <p className="text-sm text-ink/80 leading-relaxed">{solution}</p>
              </div>

              <div className="mt-auto pt-5 border-t border-ink/10 flex items-end justify-between gap-3">
                <div>
                  <div className="text-2xl font-bold tracking-tightest text-ink leading-none">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-ink/55 mt-1.5">{metric.label}</div>
                </div>
                <div className="text-[11px] text-right text-ink/65 max-w-[45%] leading-tight">
                  {extra}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:gap-3 transition-all"
          >
            {en ? "Let's find a similar opportunity in your company" : "Najdeme i ve vaší firmě podobnou příležitost"}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Stories;
