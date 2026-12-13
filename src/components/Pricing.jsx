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
        These packages provide a guide. Your final price depends on the features, content, and support your business needs.
      </p>
      <div className="flex flex-wrap">
        {pricingOptions.map((option, index) => (
          <div className="scroll-reveal w-full p-2 sm:w-1/2 lg:w-1/3" style={{ "--reveal-delay": `${index * 90}ms` }} key={option.title}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <p className="mb-6 text-2xl font-semibold text-slate-900">
                {option.title}
                {option.title === "Business" && (
                  <span className="ml-2 inline-flex rounded-full bg-orange-50 px-3 py-1 align-middle text-xs font-semibold text-orange-800">
                    (Most Popular)
                  </span>
                )}
              </p>
              <p className="mb-8">
                <span className="block break-words text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                    {option.price}
                </span>
                <span className="tracking-tight text-slate-500">
                    guide price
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
