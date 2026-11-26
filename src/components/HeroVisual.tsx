import { Photo } from "./Photo";

/** Homepage hero visual: the client's workshop photo, with the television filling the frame. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[760px] lg:max-w-none">
      <div className="relative aspect-[1156/770] overflow-hidden rounded-2xl bg-brand-800 shadow-[0_36px_70px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/15 sm:rounded-3xl">
        <Photo name="workshopTv" width={1156} height={770} priority sizes="(min-width:1440px) 800px, (min-width:1024px) 56vw, 100vw" />
      </div>
      <div className="absolute -bottom-px -right-px h-16 w-16 rounded-br-2xl border-b-[3px] border-r-[3px] border-accent sm:h-20 sm:w-20 sm:rounded-br-3xl" aria-hidden />
    </div>
  );
}
