import Arena from "@/components/doomsday/Arena";

export const metadata = {
  title: "Beyond DoomsDay",
  description: "Choose two anime fighters and watch them clash.",
};

export default function BeyondDoomsdayPage() {
  return (
    <div
      style={{
        background:
          "radial-gradient(70rem 40rem at 88% 0%, #1662be66, transparent 70%), radial-gradient(50rem 34rem at 0% 60%, #1662be44, transparent 72%), #060b18",
      }}
    >
      <Arena />
    </div>
  );
}
