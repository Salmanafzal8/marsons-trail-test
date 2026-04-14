import { memo } from "react";
import { useAppContext } from "../context/AppContext";

const statusColors = {
  Active: "bg-green-100 text-green-700",
  "In review": "bg-yellow-100 text-yellow-700",
  Planning: "bg-blue-100 text-blue-700",
  Live: "bg-emerald-100 text-emerald-700",
  Queued: "bg-gray-100 text-gray-500",
};

const ProjectCard = memo(function ProjectCard({ project, active, onSelect }) {
  const { user } = useAppContext();
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`w-full text-left bg-[#99999926] cursor-pointer rounded-lg md:rounded-xl border border-gray-100 shrink-0 transition-all duration-300 hover:shadow-lg hover:scale-100 hover:-translate-y-1 ${
        active
          ? "bg-blue-50 border-blue-200 shadow-md"
          : "bg-[#99999926] hover:bg-gray-100"
      }`}
    >
      <div className="h-20 md:h-[100px] p-3 md:p-5 ">
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center gap-3 md:gap-6 p-0.5 bg-blue-200 rounded-full shrink-0">
            <img
              src={user?.avatar}
              alt="avatar"
              className="h-6 md:h-8 w-6 md:w-8 rounded-full object-cover border-2 border-gray-200"
            />
          </div>
          <h3 className="text-sm md:text-[18px] font-[900] text-[#0088CC] truncate flex-1">
            {project.title}
          </h3>
          {project.status && (
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                statusColors[project.status] ?? "bg-gray-100 text-gray-500"
              }`}
            >
              {project.status}
            </span>
          )}
        </div>
        <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
          {project.description}
        </p>
      </div>
    </button>
  );
});

export default function ProjectsPanel() {
  const { projects, selectedProject, setSelectedProject, loading, error } =
    useAppContext();
  return (
    <section className="lg:h-full lg:min-h-[500px] flex flex-col overflow-hidden rounded bg-white p-2 pb-4 md:pb-6 min-h-0">
      <div className="mb-4 md:mb-2 shrink-0">
        <h3 className="text-lg md:text-xl font-bold text-[#0088CC] tracking-tight uppercase">
          Projects
        </h3>
      </div>
      <div className="lg:flex-1 space-y-3 md:space-y-4 overflow-hidden flex flex-col">
        {loading.projects ? (
          <div className="lg:flex-1 space-y-3 md:space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-20 md:h-24 rounded-lg md:rounded-2xl bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        ) : error.projects ? (
          <p className="rounded-lg md:rounded-2xl bg-red-100 p-3 md:p-5 text-xs md:text-sm text-red-600">
            Unable to load projects
          </p>
        ) : (
          <div className="h-72 md:h-96 lg:h-auto lg:flex-1 flex flex-col gap-2 md:gap-3 overflow-y-auto pr-2 md:pr-4 scrollbar-blue">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                active={selectedProject?.id === project.id}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
