import React, { useState } from "react";

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  {
    question: "Sinh quyển là gì?",
    options: [
      "Toàn bộ vùng Trái Đất có sinh vật sinh sống",
      "Chỉ gồm các loài động vật",
      "Chỉ gồm các hệ sinh thái dưới nước",
      "Chỉ gồm thực vật trên cạn",
    ],
    answer: 0,
    explanation:
      "Sinh quyển là phần Trái Đất có sự sống tồn tại, bao gồm nhiều hệ sinh thái khác nhau.",
  },
  {
    question: "Quần thể sinh vật là gì?",
    options: [
      "Tập hợp nhiều loài sống cùng nhau",
      "Tập hợp các cá thể cùng loài, sống trong một khu vực nhất định",
      "Toàn bộ sinh vật trên Trái Đất",
      "Một chuỗi thức ăn",
    ],
    answer: 1,
    explanation:
      "Quần thể là tập hợp các cá thể cùng một loài, sống trong một khu vực xác định và có khả năng sinh sản.",
  },
  {
    question: "Quần xã sinh vật gồm:",
    options: [
      "Một loài sinh vật",
      "Các cá thể cùng loài",
      "Nhiều quần thể thuộc các loài khác nhau cùng sống trong một khu vực",
      "Chỉ các sinh vật sản xuất",
    ],
    answer: 2,
    explanation:
      "Quần xã gồm nhiều quần thể của các loài khác nhau cùng sống trong một khu vực và có quan hệ với nhau.",
  },
  {
    question: "Hệ sinh thái gồm những thành phần nào?",
    options: [
      "Chỉ sinh vật",
      "Chỉ môi trường",
      "Quần xã sinh vật và môi trường sống của quần xã",
      "Chỉ động vật và thực vật",
    ],
    answer: 2,
    explanation:
      "Hệ sinh thái gồm quần xã sinh vật và môi trường sống của quần xã, giữa chúng có sự tương tác với nhau.",
  },
  {
    question: "Trong chuỗi thức ăn, thực vật thường giữ vai trò:",
    options: [
      "Sinh vật tiêu thụ",
      "Sinh vật phân giải",
      "Sinh vật sản xuất",
      "Sinh vật ăn thịt",
    ],
    answer: 2,
    explanation:
      "Thực vật có khả năng quang hợp để tạo chất hữu cơ nên được gọi là sinh vật sản xuất.",
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-2xl">
            🔬
          </div>

          <div>
            <h1 className="text-lg font-bold text-emerald-700">
              PHÒNG THÍ NGHIỆM SINH THÁI AI
            </h1>
            <p className="text-xs text-gray-500">
              Khoa học tự nhiên 8
            </p>
          </div>
        </div>

        <div className="hidden rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 sm:block">
          🌱 Khám phá thế giới sinh vật
        </div>
      </div>
    </header>
  );
}

function ProgressBar({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="mb-5">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-medium text-gray-600">
          Tiến độ nhiệm vụ
        </span>
        <span className="font-bold text-emerald-600">
          {current}/{total}
        </span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function Flow({
  text,
  active = false,
}: {
  text: string;
  active?: boolean;
}) {
  return (
    <div
      className={`w-full rounded-xl border px-3 py-2 text-sm transition ${
        active
          ? "border-emerald-500 bg-emerald-500 text-white"
          : "border-emerald-100 bg-white text-gray-700"
      }`}
    >
      {text}
    </div>
  );
}

function KnowledgeCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl">
          {icon}
        </div>

        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>

      <div className="text-sm leading-6 text-gray-600">{children}</div>
    </div>
  );
}

function App() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[questionIndex];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(index);

    if (index === currentQuestion.answer) {
      setScore((value) => value + 20);
    }
  };

  const handleNext = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  };

  const restartGame = () => {
    setStarted(false);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-white text-gray-800">
        <Header />

        <main className="mx-auto max-w-5xl px-4 py-8">
          <div className="rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-lg">
            <div className="mb-4 text-7xl">
              {score >= 80 ? "🏆" : score >= 50 ? "🌱" : "💪"}
            </div>

            <h2 className="mb-3 text-3xl font-bold text-emerald-700">
              Hoàn thành nhiệm vụ!
            </h2>

            <p className="mb-6 text-gray-600">
              Em đã hoàn thành thử thách khám phá hệ sinh thái.
            </p>

            <div className="mx-auto mb-6 max-w-sm rounded-2xl bg-emerald-50 p-6">
              <p className="text-sm text-gray-500">Điểm của em</p>
              <p className="my-2 text-5xl font-black text-emerald-600">
                {score}/100
              </p>

              <p className="font-medium text-gray-700">
                {score === 100
                  ? "Xuất sắc! Nhà sinh thái học tương lai! 🌟"
                  : score >= 80
                  ? "Rất tốt! Em đã hoàn thành nhiệm vụ rất tốt! 👏"
                  : score >= 50
                  ? "Khá tốt! Hãy tiếp tục luyện tập nhé! 🌿"
                  : "Cố gắng thêm một chút nữa nhé! 💪"}
              </p>
            </div>

            <button
              onClick={restartGame}
              className="rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white shadow-md transition hover:bg-emerald-700"
            >
              🔄 Chơi lại
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="min-h-screen bg-white text-gray-800">
        <Header />

        <main className="mx-auto max-w-7xl px-4 py-8">
          <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg">
            <div className="grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
              <div>
                <div className="mb-4 inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
                  🔎 NHIỆM VỤ KHÁM PHÁ
                </div>

                <h2 className="mb-4 text-3xl font-black leading-tight text-gray-800 md:text-5xl">
                  Em đang ở
                  <span className="text-emerald-600">
                    {" "}
                    khu sinh học
                  </span>{" "}
                  nào?
                </h2>

                <p className="mb-6 max-w-xl leading-7 text-gray-600">
                  Hãy trở thành một nhà sinh thái học nhí. Quan sát,
                  suy luận và trả lời các câu hỏi để khám phá mối quan
                  hệ giữa cá thể, quần thể, quần xã, hệ sinh thái và
                  sinh quyển.
                </p>

                <button
                  onClick={() => setStarted(true)}
                  className="rounded-xl bg-emerald-600 px-7 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700"
                >
                  🚀 Bắt đầu khám phá
                </button>
              </div>

              <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-emerald-50 p-8">
                <div className="text-center">
                  <div className="mb-4 text-8xl">🌳</div>
                  <div className="flex justify-center gap-4 text-5xl">
                    <span>🦋</span>
                    <span>🐦</span>
                    <span>🐝</span>
                  </div>
                  <p className="mt-5 font-bold text-emerald-700">
                    Cùng khám phá thiên nhiên!
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-3">
            <KnowledgeCard icon="🧬" title="Cá thể">
              Một sinh vật riêng lẻ thuộc một loài nhất định.
            </KnowledgeCard>

            <KnowledgeCard icon="🌿" title="Quần thể">
              Các cá thể cùng loài sống trong một khu vực xác định.
            </KnowledgeCard>

            <KnowledgeCard icon="🌍" title="Hệ sinh thái">
              Quần xã sinh vật cùng với môi trường sống và các mối
              quan hệ giữa chúng.
            </KnowledgeCard>
          </section>

          <section className="mt-8 rounded-2xl bg-gray-50 p-5">
            <h3 className="mb-4 text-lg font-bold text-gray-800">
              🧭 Lộ trình khám phá
            </h3>

            <div className="grid gap-3 md:grid-cols-4">
              <Flow text="Cá thể" active />
              <Flow text="Quần thể" />
              <Flow text="Quần xã" />
              <Flow text="Hệ sinh thái → Sinh quyển" />
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-5 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="mb-1 text-sm font-medium text-emerald-600">
            🔬 NHIỆM VỤ {questionIndex + 1}
          </div>

          <h2 className="text-2xl font-bold text-gray-800">
            Thử thách Nhà sinh thái học
          </h2>
        </div>

        <ProgressBar
          current={questionIndex + 1}
          total={questions.length}
        />

        <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-lg md:p-8">
          <div className="mb-6 rounded-2xl bg-emerald-50 p-5">
            <p className="text-lg font-bold leading-8 text-gray-800">
              {currentQuestion.question}
            </p>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.answer;

              let className =
                "w-full rounded-2xl border-2 p-4 text-left font-medium transition ";

              if (selectedAnswer === null) {
                className +=
                  "border-gray-200 bg-white hover:border-emerald-400 hover:bg-emerald-50";
              } else if (isCorrect) {
                className +=
                  "border-emerald-500 bg-emerald-50 text-emerald-700";
              } else if (isSelected) {
                className += "border-red-400 bg-red-50 text-red-700";
              } else {
                className +=
                  "border-gray-200 bg-gray-50 text-gray-400";
              }

              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={className}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{option}</span>

                    {selectedAnswer !== null && isCorrect && (
                      <span className="ml-auto text-xl">✅</span>
                    )}

                    {selectedAnswer !== null &&
                      isSelected &&
                      !isCorrect && (
                        <span className="ml-auto text-xl">❌</span>
                      )}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div
              className={`mt-6 rounded-2xl p-5 ${
                selectedAnswer === currentQuestion.answer
                  ? "bg-emerald-50"
                  : "bg-red-50"
              }`}
            >
              <div className="mb-2 font-bold">
                {selectedAnswer === currentQuestion.answer
                  ? "🎉 Chính xác!"
                  : "💡 Chưa chính xác!"}
              </div>

              <p className="text-sm leading-6 text-gray-700">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleNext}
              disabled={selectedAnswer === null}
              className={`rounded-xl px-6 py-3 font-bold text-white transition ${
                selectedAnswer === null
                  ? "cursor-not-allowed bg-gray-300"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {questionIndex === questions.length - 1
                ? "🏁 Xem kết quả"
                : "➡️ Câu tiếp theo"}
            </button>
          </div>
        </section>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
          <span className="text-sm text-gray-500">
            Điểm hiện tại
          </span>

          <span className="text-2xl font-black text-emerald-600">
            {score}/100
          </span>
        </div>
      </main>
    </div>
  );
}

export default App;