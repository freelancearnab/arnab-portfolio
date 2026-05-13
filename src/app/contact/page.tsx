import ContactPage from "@/components/ContactPage/ContactPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Arnab Mondal",
  description:
    "Get in touch with Arnab Mondal for collaborations, freelance projects, and elite digital experiences.",
};

const Page = () => {
  return <ContactPage />;
};

export default Page;
