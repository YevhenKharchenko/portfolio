import { Hero } from "@/components/Hero/Hero";
import { SelectedWork } from "@/components/SelectedWork/SelectedWork";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <SelectedWork />
    </main>
  );
}
