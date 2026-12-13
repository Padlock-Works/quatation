import { clientExpectations } from "../constants";
const Testimonials = () => {
  return (
    <div id="testimonials" className="mt-10 tracking-wide">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20">
        What to expect
      </h2>
      <div className="flex flex-wrap justify-center">
        {clientExpectations.map((expectation, index) => (
          <div className="scroll-reveal w-full px-4 py-2 sm:w-1/2 lg:w-1/3" style={{ "--reveal-delay": `${index * 70}ms` }} key={expectation.title}>
            <div className="bg-neutral-900 rounded-md p-6 text-md border border-neutral-800 font-thin">
              <h3 className="mb-3 text-lg font-semibold text-white">{expectation.title}</h3>
              <p className="text-neutral-400">{expectation.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
