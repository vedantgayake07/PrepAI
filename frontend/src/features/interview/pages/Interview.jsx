import { useState , useEffect} from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useParams } from "react-router";


const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical");
  const [openIndex, setOpenIndex] = useState(0);
  const {report , fetchReportById , loading , getResumePdf} = useInterview()

  const {id} = useParams()

  useEffect(() => {
    if(id)
    {
      fetchReportById(id)
    }
  }, [id])

  if (loading || !report) {
  return (
    <main className="min-h-screen w-full bg-[#111111] flex justify-center items-center">
      <p className="text-neutral-400 text-lg animate-pulse">
        Loading your interview strategy...
      </p>
    </main>
  );
}
  

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getSeverityStyle = (severity) => {
    if (severity === "high") return "bg-rose-500/15 text-rose-400 border-rose-500/30";
    if (severity === "medium") return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  };

  return (
    <main className="min-h-screen w-full bg-[#111111] text-neutral-100 flex flex-col lg:flex-row">
      
      {/* Left Sidebar: Navigation & Resume Download */}
      <aside className="w-full lg:w-64 bg-neutral-900 border-b lg:border-b-0 lg:border-r border-neutral-800 p-6 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">
              Interview Strategy
            </p>
            <h2 className="text-lg font-bold text-white mt-1">
              Preparation Hub
            </h2>
          </div>

          <nav className="flex lg:flex-col gap-2 overflow-x-auto">
            <button
              onClick={() => { setActiveTab("technical"); setOpenIndex(0); }}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "technical"
                  ? "bg-rose-600 text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              Technical Questions ({report.technicalQuestions.length})
            </button>

            <button
              onClick={() => { setActiveTab("behavioral"); setOpenIndex(0); }}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "behavioral"
                  ? "bg-rose-600 text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              Behavioral Questions ({report.behavioralQuestions.length})
            </button>

            <button
              onClick={() => setActiveTab("roadmap")}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "roadmap"
                  ? "bg-rose-600 text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              7-Day Roadmap
            </button>
          </nav>
        </div>

        <button
          onClick={()=>{getResumePdf(id)}}
          type="button"
          className="w-full px-4 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium cursor-pointer active:scale-95 transition-all duration-200"
        >
          Download AI Resume
        </button>
      </aside>

      {/* Center Panel: Main Dynamic Content */}
      <section className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <header className="border-b border-neutral-800 pb-4">
          <h1 className="text-2xl font-bold text-white">
            {activeTab === "technical" && "Technical Interview Questions"}
            {activeTab === "behavioral" && "Behavioral Interview Questions"}
            {activeTab === "roadmap" && "Day-by-Day Preparation Roadmap"}
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            {activeTab === "roadmap"
              ? "Structured study plan tailored to close your skill gaps."
              : "Click any question to view the interviewer's intent and answering strategy."}
          </p>
        </header>

        {/* Technical or Behavioral Accordion List */}
        {(activeTab === "technical" || activeTab === "behavioral") && (
          <div className="flex flex-col gap-4">
            {(activeTab === "technical"
              ? report.technicalQuestions
              : report.behavioralQuestions
            ).map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleQuestion(index)}
                    className="w-full p-5 text-left flex justify-between items-start gap-4 cursor-pointer hover:bg-neutral-800/50 transition-colors"
                  >
                    <span className="font-medium text-white leading-relaxed">
                      <span className="text-rose-500 font-bold mr-2">
                        Q{index + 1}.
                      </span>
                      {item.question}
                    </span>
                    <span className="text-neutral-400 text-sm shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-neutral-800/80 flex flex-col gap-4 text-sm">
                      <div className="bg-neutral-800/60 p-3.5 rounded-xl">
                        <p className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1">
                          Interviewer Intention
                        </p>
                        <p className="text-neutral-300 leading-relaxed">
                          {item.intention}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                          How to Answer
                        </p>
                        <p className="text-neutral-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Preparation Roadmap Timeline */}
        {activeTab === "roadmap" && (
          <div className="flex flex-col gap-4">
            {report.preparationPlan.map((plan) => (
              <div
                key={plan.day}
                className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-rose-600/20 text-rose-400 text-xs font-bold">
                    Day {plan.day}
                  </span>
                  <h3 className="font-semibold text-white">{plan.focus}</h3>
                </div>

                <ul className="list-disc list-inside text-sm text-neutral-300 flex flex-col gap-1.5 pl-1">
                  {plan.tasks.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Right Sidebar: Match Score & Skill Gaps */}
      <aside className="w-full lg:w-72 bg-neutral-900 border-t lg:border-t-0 lg:border-l border-neutral-800 p-6 flex flex-col gap-6">
        <div className="bg-neutral-800/60 border border-neutral-800 p-5 rounded-2xl text-center">
          <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
            Profile Match Score
          </p>
          <p className="text-4xl font-extrabold text-rose-500 mt-2">
            {report.matchScore}%
          </p>
          <p className="text-xs text-neutral-400 mt-1">
            Strong alignment with target role
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
            Skill Gaps to Address
          </h3>

          <div className="flex flex-col gap-2">
            {report.skillGaps.map((gap, index) => (
              <div
                key={index}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium flex justify-between items-center gap-2 ${getSeverityStyle(
                  gap.severity
                )}`}
              >
                <span>{gap.skill}</span>
                <span className="uppercase text-[10px] font-bold px-2 py-0.5 rounded bg-black/30">
                  {gap.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>

    </main>
  );
};

export default Interview;