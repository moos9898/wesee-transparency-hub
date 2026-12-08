import { COMPANY_CARDS } from "@/lib/company-cards/amazon";

// Identity for the ten scored companies, in code so the index renders even
// when the database is unreachable. Scores come only from COMPANY_CARDS.
export interface TenCompany {
  slug: string;
  name: string;
  ticker: string;
  industry: string;
  country: string;
  overall_score: number;
}

const IDENTITY: Array<Omit<TenCompany, "overall_score">> = [
  { slug: "costco-com", name: "Costco", ticker: "COST", industry: "Retail", country: "United States" },
  { slug: "berkshire-com", name: "Berkshire Hathaway", ticker: "BRK", industry: "Conglomerate", country: "United States" },
  { slug: "jpmorgan-com", name: "JPMorgan Chase", ticker: "JPM", industry: "Banking", country: "United States" },
  { slug: "nvidia-com", name: "Nvidia", ticker: "NVDA", industry: "Technology", country: "United States" },
  { slug: "apple-com", name: "Apple", ticker: "AAPL", industry: "Technology", country: "United States" },
  { slug: "walmart-com", name: "Walmart", ticker: "WMT", industry: "Retail", country: "United States" },
  { slug: "alphabet-com", name: "Alphabet", ticker: "GOOGL", industry: "Technology", country: "United States" },
  { slug: "amazon-com", name: "Amazon", ticker: "AMZN", industry: "Retail / Technology", country: "United States" },
  { slug: "meta-com", name: "Meta", ticker: "META", industry: "Technology", country: "United States" },
  { slug: "microsoft-com", name: "Microsoft", ticker: "MSFT", industry: "Technology", country: "United States" },
];

export const TEN_COMPANIES: TenCompany[] = IDENTITY.map((c) => ({
  ...c,
  overall_score: COMPANY_CARDS[c.slug].overall,
})).sort((a, b) => b.overall_score - a.overall_score);
