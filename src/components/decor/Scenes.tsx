/**
 * Мультяшные сцены-заглушки: показываются, пока не добавлены реальные фото.
 * Это иллюстрации, а не «фото детского сада» — реальные снимки добавляются в public/images/.
 */
import { Ball, Bush, Cloud, Fence, Flower, House, Kid, Leaf, Mushroom, Slide, Swing, Tree } from "./Art";

export function KindergartenScene({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`relative h-full w-full overflow-hidden ${className ?? ""}`} style={{ background: "linear-gradient(#CDEBF7 0%, #FFF1CC 62%, #FFE3B0 100%)" }}>
      <Cloud className="anim-cloud absolute left-[8%] top-[10%] w-[24%]" />
      <Cloud className="anim-cloud absolute left-[46%] top-[18%] w-[15%]" style={{ ["--dur" as string]: "22s", ["--drift" as string]: "-20px" }} />
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[38%] w-full">
        <path d="M0 50C90 10 170 20 250 44s110 20 150 6v70H0Z" fill="#B5DC80" />
        <path d="M0 80c80-26 200-30 280-6s90 14 120 6v40H0Z" fill="#8BC34A" />
      </svg>
      <House className="absolute bottom-[20%] left-[30%] w-[40%]" wall="#FFF5E1" roof="#FF922B" door="#8BC34A" variant={2} />
      <Tree crown="orange" className="absolute bottom-[20%] left-[8%] w-[20%]" />
      <Tree crown="yellow" className="absolute bottom-[19%] right-[7%] w-[18%]" style={{ ["--dur" as string]: "6s" }} />
      <Fence className="absolute bottom-[10%] left-[4%] w-[26%]" posts={4} />
      <Kid className="anim-bob absolute bottom-[6%] right-[26%] w-[11%]" shirt="#8BC34A" />
      <Mushroom className="absolute bottom-[7%] right-[12%] w-[7%]" />
      <Flower className="absolute bottom-[6%] left-[32%] w-[5%]" petal="#FFD43B" />
      <Leaf color="red" className="absolute left-[24%] top-[40%] w-[5%] rotate-12" />
    </div>
  );
}

export function PlayScene({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`relative h-full w-full overflow-hidden ${className ?? ""}`} style={{ background: "linear-gradient(#FFF6CF 0%, #FFE7BE 60%, #C5E1A5 60%, #A9D373 100%)" }}>
      <Cloud className="anim-cloud absolute left-[10%] top-[10%] w-[34%]" />
      <Swing className="absolute bottom-[28%] left-[6%] w-[44%]" />
      <Slide className="absolute bottom-[30%] right-[4%] w-[46%]" />
      <Kid className="anim-bob absolute bottom-[14%] left-[40%] w-[16%]" shirt="#FF922B" bow="#FFD43B" hair="#8D5A3B" />
      <Ball className="anim-bob absolute bottom-[12%] right-[22%] w-[11%]" style={{ ["--dur" as string]: "2.4s" }} />
      <Bush className="absolute bottom-[4%] left-[2%] w-[26%]" />
      <Leaf color="orange" className="absolute right-[12%] top-[14%] w-[9%] -rotate-12" />
    </div>
  );
}
