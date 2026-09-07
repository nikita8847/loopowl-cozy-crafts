const messages = [
  "Handmade with love — PAN India delivery available",
  "Free shipping on orders above ₹999",
  "Made with tiny loops and lots of love",
  "Every order is crocheted by hand, one stitch at a time",
];

export function AnnouncementBar() {
  return (
    <div className="overflow-hidden border-b border-border bg-blush/60 py-2 text-blush-foreground">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-xs tracking-[0.18em] uppercase">
        {[...messages, ...messages].map((m, i) => (
          <span key={i} className="flex items-center gap-10">
            {m}
            <span aria-hidden="true" className="text-primary">
              ✿
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
