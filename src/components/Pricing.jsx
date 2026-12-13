import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";
const Pricing = () => {
  return (
    <section id="pricing" className="mt-24">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-orange-700">Straightforward pricing</p>
      <h2 className="my-4 text-center text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        A starting point for every stage
      </h2>
      <p className="mx-auto mb-8 max-w-2xl text-center leading-7 text-slate-600">
        These packages provide a guide. Your final quotation will reflect the features, content, and support your project needs.
      </p>
      <div className="flex flex-wrap">
        {pricingOptions.map((option, index) => (
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2" key={index}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <p className="mb-6 text-2xl font-semibold text-slate-900">
                {option.title}
                {option.title === "Professional" && (
                  <span className="bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text text-xl mb-4 ml-2">
                    (Most Popular)
                  </span>
                )}
              </p>
              <p className="mb-8">
                <span className="mr-2 text-4xl font-semibold text-slate-900">
                    {option.price}
                </span>
                <span className="tracking-tight text-slate-500">
                    per project
                </span>
              </p>
              <ul className="">
                {option.features.map((feature,index)=>(
                    <li key={index} className="mt-5 flex items-center text-slate-700">
                        <CheckCircle2 className="shrink-0 text-emerald-600" size={18} />
                        <span className="ml-3">
                            {feature}
                        </span>
                    </li>
                ))}
              </ul>
              <a href="#quotation-tool" className="mt-10 inline-flex h-12 w-full items-center justify-center rounded-xl border border-orange-700 text-center font-semibold tracking-tight text-orange-800 transition duration-200 hover:bg-orange-700 hover:text-white">Discuss this package</a>
            </section>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
