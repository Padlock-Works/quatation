import {features} from "../constants"

const FeatureSection = () => {
  return (
    <section id="features" className="relative mt-20 border-b border-neutral-200">
        <div className="text-center">
            <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
                WHAT I CAN HELP WITH
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
                Practical digital services, built around your needs
            </h2>
        </div>
        <div className="flex flex-wrap mt-10 lg:mt-20">
            {features.map((feature,index)=>(
                <div className="scroll-reveal w-full p-3 sm:w-1/2 lg:w-1/3" style={{ "--reveal-delay": `${index * 70}ms` }} key={feature.text}>
                    <div className="flex h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex mx-3 h-11 w-11 shrink-0 p-2 bg-orange-50 text-orange-700 justify-center items-center rounded-xl">
                            {feature.icon}
                        </div>
                        <div>
                            <h3 className="mt-1 mb-3 text-lg font-semibold text-slate-900">{feature.text}</h3>
                            <p className="text-sm leading-6 text-slate-600">
                                {feature.description}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default FeatureSection