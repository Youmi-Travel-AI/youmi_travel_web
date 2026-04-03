const cards = [
  {
    icon: "/assets/icons/instant_planning.svg",
    prefixTitle: "INSTANT PLANNING",
    title: "極速規劃",
    subtitle:
      "AI 驅動的智慧行程規劃，數秒內生成最佳旅遊路線，省去繁瑣的前置作業。",
  },
  {
    icon: "/assets/icons/curated_experience.svg",
    prefixTitle: "CURATED EXPERIENCE",
    title: "精緻體驗",
    subtitle:
      "每一個推薦都經過嚴格篩選，呈現真正值得探索的景點、餐廳與住宿。",
  },
  {
    icon: "/assets/icons/worry_free_travel.svg",
    prefixTitle: "WORRY-FREE TRAVEL",
    title: "無憂旅程",
    subtitle:
      "即時客服、保險保障與緊急應變支援，讓您專注享受每一刻旅途時光。",
  },
];

export default function WhyYoumiSection() {
  return (
    <section id="why-youmi" className="bg-[#121317] px-8 md:px-16 lg:px-24 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <p className="text-primary text-sm tracking-widest uppercase mb-4">
          WHY YOUMI
        </p>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light leading-tight">
            為什麼選擇
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
            Youmi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.prefixTitle}
              className="flex flex-col gap-4 p-8"
            >
              <div className="mb-2 text-primary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.icon}
                  alt={card.title}
                  width={40}
                  height={40}
                  className="text-primary"
                  style={{ filter: "brightness(0) saturate(100%) invert(62%) sepia(52%) saturate(462%) hue-rotate(127deg) brightness(95%) contrast(92%)" }}
                />
              </div>
              <p className="text-white/40 text-xs tracking-widest uppercase">
                {card.prefixTitle}
              </p>
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
