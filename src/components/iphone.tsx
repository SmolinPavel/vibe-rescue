import type { StaticImageData } from "next/image";

type IPhoneProps = {
  screen: StaticImageData;
  /** The same screenshot with fewer pixels, for phones. */
  smallScreen: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
};

const sideButton =
  "absolute w-[1.1%] rounded-[1px] bg-linear-to-r from-[#5c6163] to-[#8e9395]";

/** An iPhone body drawn around a real screenshot. Sizes are relative, so it scales with its width. */
export function IPhone({
  screen,
  smallScreen,
  alt,
  sizes,
  className = "",
}: IPhoneProps) {
  return (
    <div className={`relative ${className}`}>
      <span className={`${sideButton} -left-[0.8%] top-[17.5%] h-[3.6%]`} />
      <span className={`${sideButton} -left-[0.8%] top-[24%] h-[6.6%]`} />
      <span className={`${sideButton} -left-[0.8%] top-[32.4%] h-[6.6%]`} />
      <span className={`${sideButton} -right-[0.8%] top-[27%] h-[10.4%]`} />
      <div className="relative rounded-[17.5%/8.4%] bg-linear-to-br from-[#a9adae] via-[#6d7274] to-[#93989a] p-[0.9%] shadow-[0_28px_48px_-12px_rgb(0_0_0/0.5)]">
        <div className="rounded-[16.8%/8%] bg-black p-[2.7%]">
          {/* Without an image optimizer, next/image can't offer two sizes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            srcSet={`${smallScreen.src} ${smallScreen.width}w, ${screen.src} ${screen.width}w`}
            sizes={sizes}
            src={screen.src}
            width={screen.width}
            height={screen.height}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-[14.4%/6.6%]"
          />
        </div>
      </div>
    </div>
  );
}
