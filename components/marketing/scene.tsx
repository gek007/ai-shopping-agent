import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/**
 * A full-width picture with words beside it. On wide screens the picture
 * fills one side and runs out into black behind the words; on phones it
 * sits above them.
 */
export function Scene({
  picture,
  side,
  focus,
  children,
}: {
  picture: StaticImageData;
  /** The side of the screen the picture is on. */
  side: "left" | "right";
  /** The part of the picture to keep in frame, as a CSS object-position. */
  focus: string;
  children: ReactNode;
}) {
  return (
    <section className={`scene scene-${side}`}>
      <div aria-hidden className="scene-picture">
        <Image
          src={picture}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 64rem) 74vw, 100vw"
          className="object-cover"
          style={{ objectPosition: focus }}
        />
      </div>
      <div className="relative mx-auto -mt-20 w-full max-w-[84rem] px-5 pb-24 sm:px-8 lg:mt-0 lg:px-12 lg:py-44">
        {children}
      </div>
    </section>
  );
}
