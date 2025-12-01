export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 md:py-16">
      <div className="max-w-[1024px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Left Column */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
              明日の必需品を今日創造する
            </h3>
            <p className="text-gray-400 text-xs md:text-sm mb-1 md:mb-2">
              〒100-0001
            </p>
            <p className="text-gray-400 text-xs md:text-sm mb-1 md:mb-2">
              東京都千代田区千代田1-1-1
            </p>
            <p className="text-gray-400 text-xs md:text-sm">
              contact@sparkleai.com
            </p>
          </div>

          {/* Middle Column - Company */}
          <div>
            <h4 className="font-bold mb-3 md:mb-4 text-sm md:text-base">Company</h4>
            <ul className="space-y-1 md:space-y-2 text-gray-400 text-xs md:text-sm">
              <li>
                <a href="#company" className="hover:text-white">
                  会社概要
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white">
                  ニュース
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-white">
                  採用情報
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column - Services */}
          <div>
            <h4 className="font-bold mb-3 md:mb-4 text-sm md:text-base">Services</h4>
            <ul className="space-y-1 md:space-y-2 text-gray-400 text-xs md:text-sm">
              <li>
                <a href="#onbridge" className="hover:text-white">
                  onBridge
                </a>
              </li>
              <li>
                <a href="#project-on" className="hover:text-white">
                  project: On
                </a>
              </li>
              <li>
                <a href="#finestt" className="hover:text-white">
                  finestt
                </a>
              </li>
              <li>
                <a href="#rattle" className="hover:text-white">
                  Rattle
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg md:text-xl font-bold">Sparkle AI</span>
            </div>
            <div className="text-gray-400 text-xs md:text-sm text-center">
              <p>© 2023 Sparkle AI. All rights reserved.</p>
              <a href="#privacy" className="hover:text-white mt-1 md:mt-2 inline-block">
                プライバシーポリシー
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

