export default function Hero() {
  return (
    <section className="relative pt-[76px] pb-16 min-h-[400px] md:min-h-[675px] flex items-center justify-center overflow-hidden">
      {/* Background with gradient and dots */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1024px] mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black mb-6 md:mb-8 leading-tight">
          明日の必需品を今日創造する
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 md:mt-12">
          <button className="w-full sm:w-auto px-6 md:px-8 py-3 border-2 border-black text-black rounded hover:bg-black hover:text-white transition-colors text-sm md:text-base">
            お問い合わせ
          </button>
          <button className="w-full sm:w-auto px-6 md:px-8 py-3 bg-black text-white rounded hover:bg-gray-800 transition-colors text-sm md:text-base">
            サービス一覧
          </button>
        </div>
      </div>
    </section>
  );
}

