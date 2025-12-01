export default function CTASection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-[708px] mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-black mb-4 md:mb-6">
          まだ質問がありますか？
        </h2>
        <p className="text-gray-600 mb-8 md:mb-12 text-sm md:text-base">
          お気軽にお問い合わせください。
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
          <button className="w-full sm:w-auto px-6 md:px-8 py-2 md:py-3 border-2 border-black text-black rounded hover:bg-black hover:text-white transition-colors text-sm md:text-base">
            会社概要をダウンロード
          </button>
          <button className="w-full sm:w-auto px-6 md:px-8 py-2 md:py-3 bg-black text-white rounded hover:bg-gray-800 transition-colors text-sm md:text-base">
            お問い合わせ
          </button>
        </div>
      </div>
    </section>
  );
}

