"use client";

import { useState } from "react";

const img6 = "https://www.figma.com/api/mcp/asset/bc3e1d44-a976-4b78-9e2e-979258904222";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="flex flex-col items-start relative shrink-0 w-full">
      <div className="border-[rgba(6,3,12,0.15)] border-b-0 border-l-0 border-r-0 border-solid border-t relative shrink-0 w-full">
        <button
          onClick={onToggle}
          className="box-border flex gap-6 items-center overflow-clip px-0 py-4 relative rounded-[inherit] w-full"
        >
          <p className="flex-[1_0_0] font-bold leading-[1.5] min-h-px min-w-px relative shrink-0 text-[#06030c] text-xs whitespace-pre-wrap text-left">
            {question}
          </p>
          <div className="overflow-clip relative shrink-0 w-8 h-8">
            <div className="absolute inset-[34.18%_25.83%_38.06%_25.93%]">
              <div className="absolute inset-0">
                <img alt="" className="block max-w-none w-full h-full" src={img6} />
              </div>
            </div>
          </div>
        </button>
      </div>
      {isOpen && (
        <div className="box-border flex gap-4 items-start pb-5 pt-0 px-0 relative shrink-0 w-full">
          <p className="flex-[1_0_0] font-normal leading-[1.5] max-w-[768px] min-h-px min-w-px relative shrink-0 text-[#06030c] text-xs whitespace-pre-wrap">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function MobileFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "サービスの利用方法は？",
      answer: "当社のサービスは、簡単な手順でご利用いただけます。まずは公式サイトにアクセスし、アカウントを作成してください。その後、各種機能をお試しいただけます。"
    },
    {
      question: "料金プランは？",
      answer: "料金プランは多様で、ニーズに応じた選択が可能です。詳細は料金ページをご覧ください。お得なプランもご用意しています。"
    },
    {
      question: "サポートはありますか？",
      answer: "はい、サポートチームが常にお手伝いします。お問い合わせフォームからご連絡いただければ、迅速に対応いたします。"
    },
    {
      question: "デモはありますか？",
      answer: "はい、デモ版をご用意しています。公式サイトから簡単にアクセス可能です。ぜひお試しください。"
    },
    {
      question: "セキュリティはどうか？",
      answer: "私たちは最高レベルのセキュリティ対策を講じています。お客様のデータは厳重に保護されていますので、ご安心ください。"
    }
  ];

  return (
    <div className="bg-white box-border flex flex-col gap-12 items-start overflow-clip px-5 py-16 relative shrink-0 w-full">
      <div className="flex flex-col gap-12 items-start max-w-[1280px] relative shrink-0 w-full">
        <div className="flex flex-col gap-5 items-start max-w-[768px] relative shrink-0 text-[#06030c] w-full whitespace-pre-wrap">
          <p className="font-medium leading-[1.2] relative shrink-0 text-[40px] tracking-[-0.4px] w-full">
            よくある質問
          </p>
          <p className="font-normal leading-[1.5] relative shrink-0 text-xs w-full">
            お客様から寄せられるよくある質問にお答えします。
          </p>
        </div>
        <div className="border-[rgba(6,3,12,0.15)] border-b border-l-0 border-r-0 border-solid border-t-0 box-border flex flex-col items-start relative shrink-0 w-full">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
        <div className="flex flex-col gap-6 items-start max-w-[560px] relative shrink-0 w-full">
          <div className="flex flex-col gap-4 items-start relative shrink-0 text-[#06030c] w-full whitespace-pre-wrap">
            <p className="font-medium leading-[1.3] relative shrink-0 text-2xl tracking-[-0.24px] w-full">
              まだ質問がありますか？
            </p>
            <p className="font-normal leading-[1.5] relative shrink-0 text-xs w-full">
              お気軽にお問い合わせください。
            </p>
          </div>
          <div className="flex gap-6 items-center relative shrink-0">
            <div className="border border-[rgba(6,3,12,0.15)] border-solid box-border flex gap-2 items-center justify-center px-3 py-1.5 relative rounded-xl shrink-0">
              <p className="font-medium leading-[1.5] relative shrink-0 text-[#06030c] text-xs">
                お問い合わせ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

