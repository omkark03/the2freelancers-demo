import Image from "next/image";

/** Ravinder and Sakshi on a block of their banner blue, cropped by its bottom edge. */
export function Duo({ priority = false, named = false }: { priority?: boolean; named?: boolean }) {
  return (
    <div className="duo">
      <div aria-hidden className="duo-block" />
      <div className="duo-people">
        <Image className="duo-r" src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="(min-width: 1000px) 860px, 130vw" priority={priority} />
        <Image className="duo-s" src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="(min-width: 1000px) 700px, 110vw" priority={priority} />
      </div>
      {named && <><p aria-hidden className="hand name-r">Ravinder</p><p aria-hidden className="hand name-s">Sakshi</p></>}
    </div>
  );
}
