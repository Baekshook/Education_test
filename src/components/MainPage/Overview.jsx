export default function Overview() {
  const overviewData = [
    {
      label: "사업명",
      value: "2026 교육·행사 운영 플랫폼",
    },
    { label: "지원대상", value: "교육·행사 참가 기업" },
    {
      label: "지원규모",
      value: "참가 기업 2,000개사",
    },
    { label: "지원내용", value: "참가 기업과 유통 담당자(MD) 간 1:1 매칭 상담 지원" },
    { label: "주관", value: "○○부처" },
    { label: "주최", value: "○○운영기관" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-1">
            Overview
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900">행사 개요</h2>
        </div>
        <div className="border-t-2 border-gray-900">
          {overviewData.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row border-b border-gray-200 py-5"
            >
              <div className="md:w-1/4 font-bold text-gray-800 mb-2 md:mb-0 pl-2">
                {item.label}
              </div>
              <div className="md:w-3/4 text-gray-600 pr-2 whitespace-pre-line">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
