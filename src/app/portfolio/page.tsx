import PortfolioPage from "@/components/PortfolioPage/PortfolioPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio — Arnab Mondal",
  description:
    "Selected works and craftsmanship by Arnab Mondal. Explore projects in fintech, e-commerce, and AI-driven design tools.",
};

const Page = () => {
  return <PortfolioPage />;
};

export default Page;
