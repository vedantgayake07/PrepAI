import { useInterview } from "../hooks/useInterview.js";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const { loading, generateReport, reports , fetchAllReports } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const resumeInputRef = useRef(null);

  useEffect(() => {
    fetchAllReports();
  }, []);

  const navigate = useNavigate();

  const handleResumeUpload = async () => {
    const resumeFile = resumeInputRef.current?.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    if (data?.interviewReport?._id) {
      navigate(`/interview/${data.interviewReport._id}`);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen w-full flex flex-col justify-center items-center px-4">
        <p className="text-neutral-300 text-lg font-medium animate-pulse">
          Generating your interview strategy...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center px-4 py-10 gap-10">
      {/* Main Form Card */}
      <div className="w-full max-w-4xl bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-6">
        {/* Left Column: Job Description */}
        <div className="w-full md:w-1/2 flex flex-col gap-2">
          <label
            htmlFor="jobDescription"
            className="text-sm font-medium text-neutral-300"
          >
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            name="jobDescription"
            id="jobDescription"
            placeholder="Enter your job-description here..."
            className="w-full h-80 md:h-full min-h-[280px] p-4 rounded-xl bg-neutral-800 text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
          />
        </div>

        {/* Right Column: Resume Upload + Self Description */}
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-neutral-300">
              Upload Resume{" "}
              <span className="text-xs text-rose-400">
                (Use resume &amp; self-description together for best results)
              </span>
            </span>

            <label
              htmlFor="resume"
              className="w-full py-6 px-4 rounded-xl border-2 border-dashed border-neutral-700 hover:border-rose-500 bg-neutral-800/50 hover:bg-neutral-800 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-1"
            >
              <span className="text-sm font-medium text-white">
                {fileName || "Click to upload your resume"}
              </span>
              <span className="text-xs text-neutral-400">
                PDF only (Max 3MB)
              </span>
            </label>
            <input
              ref={resumeInputRef}
              onChange={(e) => setFileName(e.target.files[0]?.name || "")}
              type="file"
              name="resume"
              id="resume"
              accept=".pdf"
              hidden
            />
          </div>

          <div className="flex flex-col gap-2 flex-1">
            <label
              htmlFor="selfDescription"
              className="text-sm font-medium text-neutral-300"
            >
              Self Description
            </label>
            <textarea
              value={selfDescription}
              onChange={(e) => setSelfDescription(e.target.value)}
              name="selfDescription"
              id="selfDescription"
              placeholder="Enter your self-description here..."
              className="w-full h-44 p-4 rounded-xl bg-neutral-800 text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-rose-500 resize-none"
            />
          </div>

          <button
            onClick={handleResumeUpload}
            type="button"
            className="w-full px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium cursor-pointer active:scale-95 transition-all duration-200"
          >
            Generate Interview Strategy
          </button>
        </div>
      </div>

      {/* Recent Reports Section */}
      {reports && reports.length > 0 && (
        <section className="w-full max-w-4xl flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-white">
            Your Recent Interview Plans
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => (
              <div
                key={report._id}
                onClick={() => navigate(`/interview/${report._id}`)}
                className="bg-neutral-900 border border-neutral-800 hover:border-rose-500/60 p-5 rounded-2xl flex flex-col justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-white line-clamp-1">
                    {report.title || "Interview Strategy Report"}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Generated on{" "}
                    {new Date(report.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default Home;