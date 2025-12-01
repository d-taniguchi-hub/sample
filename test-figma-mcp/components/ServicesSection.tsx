export default function ServicesSection() {
  const services = [
    {
      id: "onbridge",
      title: "onBridge",
      subtitle: "AIと電話をつなぐ最短ルート",
      description: "AIエージェント開発者のための音声通話インフラストラクチャ。次世代の音声AI体験を実現するプラットフォームです。",
      image: "/onbridge.png",
      buttons: [
        { text: "デモを試す", primary: false },
        { text: "onBridgeで接続", primary: true }
      ]
    },
    {
      id: "project-on",
      title: "project: On",
      subtitle: "音声を、最高のインターフェースへ",
      description: "音声AIプラットフォームで、体験と効率化に革命を起こします。スマートな音声インターフェースでビジネスを変革。",
      image: "/project-on.png",
      buttons: [
        { text: "資料ダウンロード", primary: false },
        { text: "プロジェクト詳細", primary: true }
      ]
    },
    {
      id: "finestt",
      title: "finestt - Crypto Wallet",
      subtitle: "",
      description: "仮想通貨の売買や送受金、投資が行える次世代仮想通貨ウォレット。安全で使いやすいブロックチェーン体験を提供。",
      image: "/finestt.png",
      buttons: [
        { text: "資料ダウンロード", primary: false },
        { text: "プロジェクト詳細", primary: true }
      ]
    },
    {
      id: "rattle",
      title: "Rattle - Marketing Platform",
      subtitle: "",
      description: "オンチェーンでマーケティングキャンペーンを実施するプラットフォーム。ブロックチェーン技術を活用した革新的なマーケティング体験。",
      image: "/rattle.png",
      buttons: [
        { text: "資料ダウンロード", primary: false },
        { text: "プロジェクト詳細", primary: true }
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-[1024px] mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-gray-100 rounded-full mb-6">
            <span className="text-sm text-black">Our works</span>
          </div>
          <h2 className="text-5xl font-bold text-black">サービス一覧</h2>
        </div>

        {/* Services Grid */}
        <div className="space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="flex-1 w-full">
                <div className="relative h-[250px] md:h-[400px] bg-gray-100 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <span className="text-sm md:text-lg">画像: {service.title}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 w-full">
                <h3 className="text-2xl md:text-4xl font-bold text-black mb-3 md:mb-4">
                  {service.title}
                </h3>
                {service.subtitle && (
                  <p className="text-xl md:text-2xl text-black mb-4 md:mb-6">{service.subtitle}</p>
                )}
                <p className="text-gray-600 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
                  {service.buttons.map((button, btnIndex) => (
                    <button
                      key={btnIndex}
                      className={`w-full sm:w-auto px-4 md:px-6 py-2 md:py-3 rounded transition-colors text-sm md:text-base ${
                        button.primary
                          ? "bg-black text-white hover:bg-gray-800"
                          : "border-2 border-black text-black hover:bg-black hover:text-white"
                      }`}
                    >
                      {button.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

