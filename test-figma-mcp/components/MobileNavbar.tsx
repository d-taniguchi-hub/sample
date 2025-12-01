"use client";

const img = "https://www.figma.com/api/mcp/asset/f46a3f77-2b7a-4b57-88a9-9a71f6bed255";
const img1 = "https://www.figma.com/api/mcp/asset/1d362452-b42a-4843-aa25-b98f1e2c12cf";

export default function MobileNavbar() {
  return (
    <div className="bg-white box-border flex flex-col items-center pb-24 pt-0 px-0 relative shrink-0 w-full">
      <div className="box-border flex h-16 items-center justify-between overflow-clip pl-5 pr-3 py-0 relative shrink-0 w-full">
        <div className="flex gap-6 items-center relative shrink-0">
          <div className="h-9 overflow-clip relative shrink-0 w-21">
            <div className="absolute h-9 left-[calc(50%+-0.33px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[70px]">
              <img alt="" className="block max-w-none w-full h-full" src={img} />
            </div>
          </div>
        </div>
        <div className="flex gap-2.5 items-center justify-center relative shrink-0 w-12 h-12">
          <div className="overflow-clip relative shrink-0 w-6 h-6">
            <div className="absolute inset-[22.6%]">
              <div className="absolute inset-0">
                <img alt="" className="block max-w-none w-full h-full" src={img1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

