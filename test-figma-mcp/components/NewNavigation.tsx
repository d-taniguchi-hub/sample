"use client";

import { useState, useEffect, useRef } from "react";

const imgVector = "https://www.figma.com/api/mcp/asset/c24c2ff4-9dee-4279-a6f6-6a289dad1885";
const imgVector1 = "https://www.figma.com/api/mcp/asset/4bba32db-6320-4336-9707-73a5dce1b86f";
const imgVector2 = "https://www.figma.com/api/mcp/asset/998098db-d909-44bb-9490-8a6316746892";
const imgVector3 = "https://www.figma.com/api/mcp/asset/ace312b0-db88-4189-99d4-f2fac80a44f4";
const imgVector4 = "https://www.figma.com/api/mcp/asset/619de25d-5902-45a8-8689-45f9c22f945c";
const imgVector5 = "https://www.figma.com/api/mcp/asset/9b17cb9b-c0b8-4b05-adf8-97a86a65e714";
const imgVector6 = "https://www.figma.com/api/mcp/asset/02946b27-ae9b-42d1-bcb2-204dfa268afe";
const imgVector7 = "https://www.figma.com/api/mcp/asset/1bedd50f-7102-4cc5-8ead-af89fb058b9c";
const imgVector8 = "https://www.figma.com/api/mcp/asset/3a510612-7e2f-451b-b9a6-e11ce0957f9a";
const imgVector9 = "https://www.figma.com/api/mcp/asset/718d8419-53a1-4bc0-af62-adcd8353d145";
const imgVector10 = "https://www.figma.com/api/mcp/asset/c32a4775-6192-4e3f-a8c9-2bb8d9ea779a";
const imgVector11 = "https://www.figma.com/api/mcp/asset/ac462cba-6405-4555-bd6c-e32d2c9dde55";
const imgVector12 = "https://www.figma.com/api/mcp/asset/1bd57201-b2d3-48c1-9485-3f2a948acf74";
const imgVector13 = "https://www.figma.com/api/mcp/asset/66e10651-429b-45cb-ac7d-8284d1e0c947";
const imgGroup = "https://www.figma.com/api/mcp/asset/8721509d-a345-438e-85fa-04521f5a3431";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/8dde5a7a-462d-4fd8-80d5-096fdae913d7";

// Chevron down icon component
function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="absolute bottom-[37.5%] left-1/4 opacity-100 right-1/4 top-[37.5%]">
        <div className="absolute inset-[-16.67%_-8.33%]">
          <img alt="" className="block max-w-none w-full h-full" src={imgVector} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </div>
  );
}

// Globe icon component
function GlobeIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="absolute inset-[8.33%] opacity-100">
        <div className="absolute inset-[-5%]">
          <img alt="" className="block max-w-none w-full h-full" src={imgVector1} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
      <div className="absolute inset-[8.33%_33.33%] opacity-100">
        <div className="absolute inset-[-5%_-12.5%]">
          <img alt="" className="block max-w-none w-full h-full" src={imgVector2} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[8.33%] opacity-100 right-[8.33%] top-1/2">
        <div className="absolute inset-[-0.67px_-5%]">
          <img alt="" className="block max-w-none w-full h-full" src={imgVector3} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </div>
  );
}

// Logo component
function SparkleAILogo() {
  return (
    <div className="h-[38.688px] opacity-100 overflow-clip relative shrink-0 w-[186px]">
      <div className="absolute contents inset-0">
        <div className="absolute contents inset-0">
          <div className="absolute contents inset-0">
            <div className="absolute bottom-[-0.33%] contents left-0 right-[0.17%] top-[12.5%]">
              <div className="absolute inset-[36.15%_61.13%_-0.33%_30.88%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector5} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[17.38%_5.23%_18.18%_82.94%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector6} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[17.38%_0.17%_19.82%_96.78%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector7} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[20.34%_70.85%_19.49%_20.98%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector8} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute bottom-[19.82%] left-1/2 opacity-100 right-[44.28%] top-[36.15%]" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector9} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[20.47%_29.28%_19.67%_66.63%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector10} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[20.47%_34.75%_19.82%_57.21%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector11} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[36.15%_52.23%_19.35%_40.15%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector12} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute inset-[36.15%_20.56%_19.43%_71.89%] opacity-100" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}')` }}>
                <div className="absolute inset-0">
                  <img alt="" className="block max-w-none w-full h-full" src={imgVector13} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
              <div className="absolute bottom-[12.08%] contents left-0 right-[84.37%] top-[12.5%]">
                <div className="absolute bottom-[12.08%] left-0 opacity-100 right-[84.37%] top-[12.5%]" style={{ maskImage: `url('${imgVector4}'), url('${imgVector4}'), url('${imgGroup}')` }}>
                  <img alt="" className="block max-w-none w-full h-full" src={imgGroup1} style={{ width: '100%', height: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewNavigation() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="backdrop-blur-[2.5px] backdrop-filter bg-[rgba(228,233,238,0.2)] box-border flex flex-col items-center justify-center px-12 py-4 relative rounded-full w-full max-w-[1437px] overflow-visible">
      <div className="box-border flex gap-[202.9px] items-center px-4 py-0 relative shrink-0 w-full">
        {/* Logo */}
        <div className="flex flex-col items-start relative shrink-0">
          <a href="/" className="flex flex-col items-start max-w-[186px] overflow-clip relative shrink-0 w-[186px]">
            <div className="box-border flex flex-col h-[38.69px] items-center justify-center overflow-clip px-0 py-[0.001px] relative shrink-0 w-[186px]">
              <SparkleAILogo />
            </div>
          </a>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col h-9 items-start relative shrink-0">
          <div className="flex gap-6 items-center justify-center relative shrink-0 w-full">
            {/* About */}
            <a href="#about" className="box-border flex gap-2.5 items-center justify-center p-2 relative shrink-0">
              <div className="flex flex-col font-normal justify-center leading-0 not-italic relative shrink-0 text-[13.672px] text-[#0a0a0a] w-[39px]">
                <p className="leading-5 whitespace-pre-wrap">About</p>
              </div>
            </a>
            {/* Blog */}
            <a href="#blog" className="box-border flex gap-2.5 h-9 items-center justify-center p-2 relative shrink-0 w-[55px]">
              <div className="flex flex-col font-normal justify-center leading-0 not-italic relative shrink-0 text-[13.891px] text-[#0a0a0a]">
                <p className="leading-5 whitespace-nowrap">Blog</p>
              </div>
            </a>
            {/* Services */}
            <div className="relative shrink-0" ref={servicesRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="bg-white box-border flex gap-0 h-9 items-center justify-center pb-[8.5px] pt-[7.5px] px-4 relative rounded-lg shrink-0"
              >
                <div className="flex flex-col font-medium justify-center leading-0 not-italic relative shrink-0 text-[13.672px] text-[#0a0a0a] text-center whitespace-nowrap">
                  <p className="leading-5">Services</p>
                </div>
                <div className="box-border flex flex-col h-3 items-start pl-1 pr-0 py-0 relative shrink-0 w-4">
                  <div className="flex flex-col items-center justify-center overflow-clip relative shrink-0 w-3 h-3">
                    <ChevronDownIcon className="flex-[1_0_0] min-h-px min-w-px relative shrink-0 w-3" />
                  </div>
                </div>
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg p-2 min-w-[150px] z-[9999]">
                  <a href="#service1" className="block px-4 py-2 hover:bg-gray-100 rounded text-sm">Service 1</a>
                  <a href="#service2" className="block px-4 py-2 hover:bg-gray-100 rounded text-sm">Service 2</a>
                  <a href="#service3" className="block px-4 py-2 hover:bg-gray-100 rounded text-sm">Service 3</a>
                </div>
              )}
            </div>
            {/* Hiring */}
            <a href="#hiring" className="box-border flex gap-2.5 items-center justify-center p-2 relative shrink-0">
              <div className="flex flex-col font-normal justify-center leading-0 not-italic relative shrink-0 text-[13.891px] text-[#0a0a0a]">
                <p className="leading-5 whitespace-nowrap">Hiring</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Section - Language, Contact, Services List */}
        <div className="flex gap-5 items-center relative shrink-0">
          {/* Language Selector */}
          <div className="relative shrink-0" ref={languageRef}>
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="bg-white box-border flex h-9 items-center justify-center pb-[8.5px] pt-[7.5px] px-3 relative rounded-lg shrink-0"
            >
              <div className="box-border flex flex-col h-4 items-start pl-0 pr-2 py-0 relative shrink-0 w-6">
                <div className="flex flex-col items-center justify-center overflow-clip relative shrink-0 w-4 h-4">
                  <GlobeIcon className="flex-[1_0_0] min-h-px min-w-px relative shrink-0 w-4" />
                </div>
              </div>
              <div className="flex flex-col font-medium justify-center leading-0 not-italic relative shrink-0 text-[13.891px] text-[#0a0a0a] text-center whitespace-nowrap">
                <p className="leading-5">English</p>
              </div>
              <div className="box-border flex flex-col h-3 items-start pl-1 pr-0 py-0 relative shrink-0 w-4">
                <div className="flex flex-col items-center justify-center overflow-clip relative shrink-0 w-3 h-3">
                  <ChevronDownIcon className="flex-[1_0_0] min-h-px min-w-px relative shrink-0 w-3" />
                </div>
              </div>
            </button>
            {isLanguageOpen && (
              <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg p-2 min-w-[120px] z-[9999]">
                <button onClick={() => setIsLanguageOpen(false)} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-sm">
                  English
                </button>
                <button onClick={() => setIsLanguageOpen(false)} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-sm">
                  日本語
                </button>
              </div>
            )}
          </div>

          {/* Contact Button */}
          <button className="bg-white border border-[#e5e5e5] border-solid box-border flex h-9 items-center justify-center pb-[8.5px] pt-[7.5px] px-[17px] relative rounded-full shrink-0 w-[105px]">
            <div className="flex flex-col font-medium justify-center leading-0 not-italic relative shrink-0 text-[13.891px] text-[#0a0a0a] text-center whitespace-nowrap">
              <p className="leading-5">お問い合わせ</p>
            </div>
          </button>

          {/* Services List Button */}
          <button className="bg-neutral-900 border border-[#e5e5e5] border-solid box-border flex h-9 items-center justify-center pb-[8.5px] pt-[7.5px] px-[17px] relative rounded-full shrink-0">
            <div className="flex flex-col font-medium justify-center leading-0 not-italic relative shrink-0 text-[13.891px] text-white text-center whitespace-nowrap">
              <p className="leading-5">サービス一覧</p>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
