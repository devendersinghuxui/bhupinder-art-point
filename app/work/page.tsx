import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Work from "@/components/Work";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Our work",
  description: "Hoardings, shop boards, glow signs, vehicle wraps, govt and event work by Bhupinder Art Point.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Work you've probably already seen on the road"
        hindi="हमारा काम — सड़कों पर, दुकानों पर, इवेंट्स में"
        intro="Real work by our team: govt signage, honour boards, name plates, shop boards and LED signs across Himachal. Filter by type to find something close to what you need."
        crumbs={[{ href: "/work", label: "Work" }]}
      />
      <Work showHeader={false} />
      <CtaBand title="Want something similar?" text="Share a photo of what you like and the spot it's for. We'll quote within 2 hours." />
    </>
  );
}
