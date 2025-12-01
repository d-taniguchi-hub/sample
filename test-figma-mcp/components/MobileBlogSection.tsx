const imgPlaceholderImage1 = "https://www.figma.com/api/mcp/asset/d5c590bd-6e9d-4441-aca4-a565e22a5838";
const imgAvatarImage = "https://www.figma.com/api/mcp/asset/61a010d2-9f18-4cdb-a8ed-48e3ab7906be";

export default function MobileBlogSection() {
  return (
    <div className="bg-white box-border flex flex-col gap-12 items-center overflow-clip px-5 py-16 relative shrink-0 w-full">
      <div className="flex flex-col gap-12 items-center max-w-[1280px] relative shrink-0 w-full">
        <div className="flex flex-col gap-3 items-center max-w-[768px] relative shrink-0 w-full">
          <div className="flex items-center relative shrink-0 w-full">
            <p className="font-semibold leading-[1.5] relative shrink-0 text-base text-[#06030c] text-center">
              ブログ
            </p>
          </div>
          <div className="flex flex-col gap-5 items-center relative shrink-0 text-[#06030c] text-center w-full whitespace-pre-wrap">
            <p className="font-medium leading-[1.2] relative shrink-0 text-[40px] tracking-[-0.4px] w-full">
              最新のブログ記事
            </p>
            <p className="font-normal leading-[1.5] relative shrink-0 text-xs w-full">
              音声AIの未来についての洞察
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-12 items-start relative shrink-0 w-full">
          <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
            <div className="aspect-[335/221] relative rounded-2xl shrink-0 w-full">
              <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-2xl w-full h-full" src={imgPlaceholderImage1} />
            </div>
            <div className="flex flex-col gap-2 items-start relative shrink-0 w-full">
              <div className="flex items-start relative rounded-md shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-[62px] whitespace-pre-wrap">
                  技術
                </p>
              </div>
              <p className="font-medium leading-[1.4] min-w-full relative shrink-0 text-[#06030c] text-xl tracking-[-0.2px] w-[min-content] whitespace-pre-wrap">
                音声AIの進化と展望
              </p>
              <p className="font-normal leading-[1.5] min-w-full relative shrink-0 text-[#06030c] text-xs w-[min-content] whitespace-pre-wrap">
                音声AIがどのように業界を変革するかについて
              </p>
            </div>
            <div className="flex gap-4 items-center relative shrink-0 w-full">
              <div className="relative shrink-0 w-12 h-12">
                <img alt="" className="block max-w-none w-full h-full" height="48" src={imgAvatarImage} width="48" />
              </div>
              <div className="flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-full whitespace-pre-wrap">
                  山田太郎
                </p>
                <div className="flex font-normal gap-2 items-center leading-[1.5] relative shrink-0 text-[#06030c] w-full">
                  <p className="font-normal relative shrink-0 text-xs">
                    11 Jan 2022
                  </p>
                  <p className="font-normal relative shrink-0 text-base">
                    •
                  </p>
                  <p className="font-normal relative shrink-0 text-xs">
                    5分で読める
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
            <div className="aspect-[335/221] relative rounded-2xl shrink-0 w-full">
              <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-2xl w-full h-full" src={imgPlaceholderImage1} />
            </div>
            <div className="flex flex-col gap-2 items-start relative shrink-0 w-full">
              <div className="flex items-start relative rounded-md shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-[62px] whitespace-pre-wrap">
                  ビジネス
                </p>
              </div>
              <p className="font-medium leading-[1.4] min-w-full relative shrink-0 text-[#06030c] text-xl tracking-[-0.2px] w-[min-content] whitespace-pre-wrap">
                音声AIのビジネス活用
              </p>
              <p className="font-normal leading-[1.5] min-w-full relative shrink-0 text-[#06030c] text-xs w-[min-content] whitespace-pre-wrap">
                ビジネスにおける音声AIの利点を探る
              </p>
            </div>
            <div className="flex gap-4 items-center relative shrink-0 w-full">
              <div className="relative shrink-0 w-12 h-12">
                <img alt="" className="block max-w-none w-full h-full" height="48" src={imgAvatarImage} width="48" />
              </div>
              <div className="flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-full whitespace-pre-wrap">
                  佐藤花子
                </p>
                <div className="flex font-normal gap-2 items-center leading-[1.5] relative shrink-0 text-[#06030c] w-full">
                  <p className="font-normal relative shrink-0 text-xs">
                    10 Feb 2022
                  </p>
                  <p className="font-normal relative shrink-0 text-base">
                    •
                  </p>
                  <p className="font-normal relative shrink-0 text-xs">
                    7分で読める
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
            <div className="aspect-[335/221] relative rounded-2xl shrink-0 w-full">
              <img alt="" className="absolute inset-0 max-w-none object-center object-cover pointer-events-none rounded-2xl w-full h-full" src={imgPlaceholderImage1} />
            </div>
            <div className="flex flex-col gap-2 items-start relative shrink-0 w-full">
              <div className="flex items-start relative rounded-md shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-[62px] whitespace-pre-wrap">
                  技術
                </p>
              </div>
              <p className="font-medium leading-[1.4] min-w-full relative shrink-0 text-[#06030c] text-xl tracking-[-0.2px] w-[min-content] whitespace-pre-wrap">
                音声認識技術の進化
              </p>
              <p className="font-normal leading-[1.5] min-w-full relative shrink-0 text-[#06030c] text-xs w-[min-content] whitespace-pre-wrap">
                最新の音声認識技術とその影響について
              </p>
            </div>
            <div className="flex gap-4 items-center relative shrink-0 w-full">
              <div className="relative shrink-0 w-12 h-12">
                <img alt="" className="block max-w-none w-full h-full" height="48" src={imgAvatarImage} width="48" />
              </div>
              <div className="flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative shrink-0">
                <p className="font-semibold leading-[1.5] relative shrink-0 text-[#06030c] text-xs w-full whitespace-pre-wrap">
                  鈴木次郎
                </p>
                <div className="flex font-normal gap-2 items-center leading-[1.5] relative shrink-0 text-[#06030c] w-full">
                  <p className="font-normal relative shrink-0 text-xs">
                    15 Mar 2022
                  </p>
                  <p className="font-normal relative shrink-0 text-base">
                    •
                  </p>
                  <p className="font-normal relative shrink-0 text-xs">
                    6分で読める
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 items-start relative shrink-0">
          <div className="border border-[rgba(6,3,12,0.15)] border-solid box-border flex gap-2 items-center justify-center px-3 py-1.5 relative rounded-xl shrink-0">
            <p className="font-medium leading-[1.5] relative shrink-0 text-[#06030c] text-xs">
              すべて見る
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

