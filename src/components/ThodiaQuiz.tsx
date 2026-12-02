import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/dienBienData';

export const ThodiaQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  const handleChoose = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getRank = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        title: 'Thổ địa Điện Biên chính hiệu',
        desc: 'Xuất sắc! Bạn nắm rất vững kiến thức địa lý, lịch sử và tinh hoa ẩm thực núi rừng Tây Bắc.'
      };
    }
    if (finalScore >= 3) {
      return {
        title: 'Nhà thám hiểm Hoa Ban',
        desc: 'Rất ấn tượng! Bạn đã sẵn sàng cho chuyến hành trình thực tế khám phá lòng chảo Mường Thanh.'
      };
    }
    return {
      title: 'Người bạn mới của Tây Bắc',
      desc: 'Đừng lo! Hãy lướt lại mục Khám phá và Góc Ẩm thực phía trên rồi thử sức lại nhé.'
    };
  };

  if (finished) {
    const rank = getRank(score);
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#14453D]/10 text-[#14453D] mb-4">
          <Award className="w-7 h-7" />
        </div>
        <div className="text-xs font-medium text-stone-500 uppercase tracking-wider">
          Kết quả thử thách
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-[#1C1917] mt-2">{rank.title}</h3>
        <p className="text-lg font-semibold text-[#14453D] mt-2 tabular-nums">
          Bạn trả lời đúng {score} / {QUIZ_QUESTIONS.length} câu hỏi
        </p>
        <p className="text-sm sm:text-base text-stone-600 mt-3 max-w-md mx-auto leading-relaxed">
          {rank.desc}
        </p>

        <button
          type="button"
          onClick={handleRestart}
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14453D] text-white text-sm font-semibold hover:bg-[#0F352E] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Chơi lại từ đầu</span>
        </button>
      </div>
    );
  }

  const progressPercent = ((currentIdx + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 max-w-3xl mx-auto">
      {/* Progress Header */}
      <div className="flex items-center justify-between gap-4 text-xs font-medium text-stone-500 mb-3 tabular-nums">
        <span>
          Câu hỏi {currentIdx + 1} / {QUIZ_QUESTIONS.length}
        </span>
        <span>Điểm hiện tại: {score}</span>
      </div>
      <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden mb-7">
        <div
          className="h-full bg-[#14453D] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question */}
      <h3 className="text-xl sm:text-2xl font-bold text-[#1C1917] leading-snug">
        {currentQ.question}
      </h3>

      {/* Options */}
      <div className="mt-6 space-y-3">
        {currentQ.options.map((opt, idx) => {
          const isThisCorrect = idx === currentQ.correctIndex;
          const isThisSelected = idx === selectedOption;

          let btnStyle =
            'border-stone-200 bg-[#FAF8F4] text-[#1C1917] hover:border-[#14453D] hover:bg-[#14453D]/5';
          if (hasAnswered) {
            if (isThisCorrect) {
              btnStyle = 'border-[#15803D] bg-[#15803D]/10 text-[#14532D]';
            } else if (isThisSelected) {
              btnStyle = 'border-[#B91C1C] bg-[#B91C1C]/10 text-[#7F1D1D]';
            } else {
              btnStyle = 'border-stone-200 bg-stone-50 text-stone-400';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
            >
              <span className="flex items-start gap-3 text-sm sm:text-base font-medium">
                <span className="font-serif font-bold tabular-nums shrink-0">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{opt}</span>
              </span>

              {hasAnswered && isThisCorrect && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] shrink-0 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đúng</span>
                </span>
              )}
              {hasAnswered && isThisSelected && !isThisCorrect && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0 whitespace-nowrap">
                  <XCircle className="w-4 h-4" />
                  <span>Chưa đúng</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {hasAnswered && (
        <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-stone-700 leading-relaxed">
            <span
              className={`font-semibold mr-1.5 ${
                isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              {isCorrect ? 'Chính xác!' : 'Ghi nhớ nhé:'}
            </span>
            {currentQ.explanation}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#14453D] text-white text-sm font-semibold hover:bg-[#0F352E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Câu tiếp theo' : 'Xem kết quả'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
