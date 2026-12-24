import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Egg Press menu: omelettes, egg rolls, half fry, bhurji, pizzas, burgers, Maggi, thali combos and a pure-veg menu, with prices.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader eyebrow="The full menu" title="Pick your eggs-perience.">
        Tap <strong>Add</strong> on anything you like, then send your order to
        us on WhatsApp.
      </PageHeader>
      <MenuExplorer />
    </>
  );
}
