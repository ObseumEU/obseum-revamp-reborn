import { useLanguage } from "@/contexts/LanguageContext";
import { categories, type Category } from "@/data/useCases";
import { categoriesEn, solutionsEn } from "@/data/useCases.en";

const localize = (c: Category, en: boolean): Category =>
  !en
    ? c
    : {
        ...c,
        ...(categoriesEn[c.slug] ?? {}),
        solutions: c.solutions.map((s) => ({ ...s, ...(solutionsEn[`${c.slug}/${s.slug}`] ?? {}) })),
      };

export const useLocalizedUseCases = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const list = categories.map((c) => localize(c, en));
  return {
    en,
    categories: list,
    total: list.reduce((n, c) => n + c.solutions.length, 0),
    getCategory: (slug: string) => list.find((c) => c.slug === slug) ?? null,
    getSolution: (cs: string, ss: string) => {
      const category = list.find((c) => c.slug === cs);
      const solution = category?.solutions.find((s) => s.slug === ss);
      return category && solution ? { category, solution } : null;
    },
  };
};
