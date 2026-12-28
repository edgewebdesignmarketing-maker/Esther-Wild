// The enamel house number from the entrance, redrawn. Used once, next to the address.
export function HousePlate() {
  return (
    <div aria-hidden className="w-32 shrink-0 self-start rounded-lg bg-[#24386b] p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]">
      <div className="relative rounded-sm border border-white/90 px-2 pt-2 pb-2 text-center font-serif text-white">
        <span className="absolute top-1/2 left-1 size-1 rounded-full bg-white/50" />
        <span className="absolute top-1/2 right-1 size-1 rounded-full bg-white/50" />
        <span className="block text-5xl leading-none">10</span>
        <span className="mt-1 block text-lg leading-none">Hintzerstraße</span>
      </div>
    </div>
  );
}
