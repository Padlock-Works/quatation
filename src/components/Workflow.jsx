import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <section id="workflow" className="mt-24 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        A clear process, from first conversation to launch
      </h2>
      <div className="mt-10 flex flex-wrap items-center justify-center">
        <div className="p-2 w-full lg:w-1/2">
          <img src={codeImg} alt="Developer working through a web project" className="w-full rounded-lg" loading="lazy" />
        </div>
        <div className="w-full pt-8 lg:w-1/2 lg:pl-10">
          {checklistItems.map((item, index) => (
            <div className="scroll-reveal mb-8" style={{ "--reveal-delay": `${index * 80}ms` }} key={item.title}>
              <div className="flex">
                <div className="text-green-400 mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full">
                  <CheckCircle2 />
                </div>
                <div>
                  <h3 className="mt-1 mb-2 text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-md text-neutral-500">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
