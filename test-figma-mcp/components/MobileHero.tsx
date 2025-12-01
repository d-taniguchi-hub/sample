"use client";

const imgPlaceholderLightbox = "https://www.figma.com/api/mcp/asset/0abb1c9c-24e1-4082-ba9a-d2c0de9295bb";
const imgPlayButton = "https://www.figma.com/api/mcp/asset/044a22f8-5d47-49a7-aeee-84b920080e5f";

function MainButtonSet({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="bg-[#7c3aed] box-border flex flex-col gap-2.5 h-9 items-center justify-center px-4 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0">
        <div className="flex gap-2.5 items-center justify-center relative shrink-0">
          <p className="font-medium leading-5 not-italic relative shrink-0 text-sm text-[#fafafa]">
            お問い合わせ
          </p>
        </div>
      </div>
      <div className="bg-[#f4f4f5] box-border flex flex-col gap-2.5 h-9 items-center justify-center px-4 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0">
        <div className="flex gap-2.5 items-center justify-center relative shrink-0">
          <p className="font-medium leading-5 not-italic relative shrink-0 text-sm text-[#09090b]">
            会社資料
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MobileHero() {
  return (
    <div className="bg-white box-border flex flex-col gap-12 items-center overflow-clip px-5 py-16 relative shrink-0 w-full">
      <div className="flex flex-col gap-12 items-start justify-center max-w-[1280px] relative shrink-0 w-full">
        <div className="flex flex-col gap-12 items-start relative shrink-0 w-full">
          <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
            <div className="flex flex-col gap-5 items-start relative shrink-0 text-[#06030c] w-full whitespace-pre-wrap">
              <p className="font-medium leading-[1.2] relative shrink-0 text-[44px] tracking-[-0.44px] w-full">
                人とAIの距離を、Sparkleでゼロに
              </p>
              <p className="font-normal leading-[1.5] relative shrink-0 text-xs w-full">
                私たちは、未来の必需品を今日創造することを目指しています。SparkleAIは、音声AI技術を通じて、生活をより便利にするソリューションを提供します。
              </p>
            </div>
            <MainButtonSet className="flex gap-4 items-start relative shrink-0" />
          </div>
          <div className="aspect-[335/335] overflow-clip relative rounded-2xl shrink-0 w-full">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-2xl">
              <img alt="" className="absolute max-w-none object-center object-cover rounded-2xl w-full h-full" src={imgPlaceholderLightbox} />
              <div className="absolute bg-[rgba(0,0,0,0.5)] inset-0 rounded-2xl" />
            </div>
            <div className="absolute left-[calc(50%+0.5px)] w-16 h-16 top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%]">
              <img alt="" className="block max-w-none w-full h-full" src={imgPlayButton} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

