import { useState, useEffect, useMemo } from "react";
import { Calculator, ClipboardList, Megaphone, ShieldAlert, Globe, Hotel, ExternalLink, X } from "lucide-react";
import { SERVICES, calculateServiceQuote } from "../constants/pricingEngine";
import { TRANSLATIONS } from "../constants/translations";

const QuotationTool = () => {
  const [activeTab, setActiveTab] = useState("quote");
  const [currentService, setCurrentService] = useState("web_dev");
  const [showSample, setShowSample] = useState(false);
  const [lang, setLang] = useState("en");
  const [feedback, setFeedback] = useState("");

  const t = TRANSLATIONS[lang];
  
  // State management using a configuration object to easily switch between services
  const [config, setConfig] = useState({
    clientName: "",
    type: "",
    multiplierValue: "",
    features: {},
    infrastructure: {},
    monthly: {},
  });

  // Initialize features based on service
  useEffect(() => {
    const service = SERVICES[currentService];
    const initialFeatures = {};
    Object.keys(service.features).forEach(f => initialFeatures[f] = (currentService === 'lodging_bms' && f === 'bms') ? true : false);
    
    const initialInfra = {};
    Object.keys(service.infrastructure).forEach(k => initialInfra[k] = Object.keys(service.infrastructure[k])[0]);
    
    const initialMonthly = {};
    Object.keys(service.monthly).forEach(k => initialMonthly[k] = Object.keys(service.monthly[k])[0]);

    setConfig(prev => ({
      ...prev,
      type: Object.keys(service.basePrices)[0],
      multiplierValue: Object.keys(service.multipliers[Object.keys(service.multipliers)[0]])[0],
      features: initialFeatures,
      infrastructure: initialInfra,
      monthly: initialMonthly,
    }));
  }, [currentService]);

  useEffect(() => {
    if (!showSample) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setShowSample(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [showSample]);

  // Keep expensive calculations out of repeated render work
  const quoteResult = useMemo(() => {
    return calculateServiceQuote(currentService, config);
  }, [currentService, config]);

  const toggleFeature = (f) => {
    setConfig((prev) => ({
      ...prev,
      features: { ...prev.features, [f]: !prev.features[f] }
    }));
  };

  const updateInfra = (key, val) => {
    setConfig(prev => ({
      ...prev,
      infrastructure: { ...prev.infrastructure, [key]: val }
    }));
  };

  const updateMonthly = (key, val) => {
    setConfig(prev => ({
      ...prev,
      monthly: { ...prev.monthly, [key]: val }
    }));
  };

  const fmt = (n) => `${quoteResult?.currency || "$"}${Math.round(n).toLocaleString()}`;

  const resetConfiguration = () => {
    const service = SERVICES[currentService];
    const initialFeatures = {};
    Object.keys(service.features).forEach((feature) => {
      initialFeatures[feature] = currentService === "lodging_bms" && feature === "bms";
    });
    const initialInfra = {};
    Object.keys(service.infrastructure).forEach((key) => {
      initialInfra[key] = Object.keys(service.infrastructure[key])[0];
    });
    const initialMonthly = {};
    Object.keys(service.monthly).forEach((key) => {
      initialMonthly[key] = Object.keys(service.monthly[key])[0];
    });

    setConfig({
      clientName: "",
      type: Object.keys(service.basePrices)[0],
      multiplierValue: Object.keys(service.multipliers[Object.keys(service.multipliers)[0]])[0],
      features: initialFeatures,
      infrastructure: initialInfra,
      monthly: initialMonthly,
    });
    setFeedback("Quotation configuration reset.");
  };

  const copyQuote = async () => {
    if (!quoteResult) return;

    const summary = [
      `${serviceData.title} price estimate`,
      `Business or project: ${config.clientName || "To be confirmed"}`,
      `Upfront cost: ${fmt(quoteResult.totalOnceOff)}`,
      `Monthly cost: ${fmt(quoteResult.monthly)}`,
      `Estimated first-year cost: ${fmt(quoteResult.total)}`,
      "",
      "This estimate may change after we confirm the project details.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setFeedback("Quote summary copied to clipboard.");
    } catch {
      setFeedback("Copy is unavailable in this browser.");
    }
  };

  const sendToWhatsApp = () => {
    const businessNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "254111250188";
    if (!businessNumber) {
      window.alert("WhatsApp sales number is not configured. Set VITE_WHATSAPP_NUMBER to enable quote delivery.");
      return;
    }
    const client = config.clientName || "To be confirmed";
    const total = fmt(quoteResult.total);
    const service = serviceData.title;
    
    let message = `*PRICE ESTIMATE: ${service}*\n`;
    message += `-----------------------------------\n`;
    message += `*For:* ${client}\n`;
    message += `*Estimated first-year cost:* ${total}\n\n`;
    message += `*Upfront project costs:*\n`;
    quoteResult.breakdown.forEach(item => {
      message += `- ${item.name}: ${fmt(item.price)}\n`;
    });
    quoteResult.setupBreakdown.forEach(item => {
      message += `- ${item.name}: ${fmt(item.price)}\n`;
    });
    message += `\n*Monthly costs:* ${fmt(quoteResult.monthly)}\n`;
    message += `*Estimated first-year costs:* ${fmt(quoteResult.monthly * 12)}\n\n`;
    message += `_This is an estimate. The final price will be confirmed after we agree on the project details._\n`;
    message += `*Next step:* Let me know a convenient time to discuss your goals and priorities.`;

    const encodedMessage = encodeURIComponent(message);
    setFeedback("Opening WhatsApp with your quotation...");
    const popup = window.open(`https://wa.me/${businessNumber}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
    if (popup) popup.opener = null;
  };

  const serviceData = SERVICES[currentService];

  return (
    <div id="quotation-tool" className="mt-20">
      <p className="sr-only" role="status" aria-live="polite">
        {feedback}
      </p>
      <div className="mb-4 flex w-full justify-end">
        <div
          role="group"
          aria-label="Choose language"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
        >
          <button 
            type="button"
            onClick={() => setLang("en")}
            aria-label="Use English"
            aria-pressed={lang === "en"}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors ${lang === "en" ? "bg-orange-700 text-white hover:bg-orange-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            EN
          </button>
          <button 
            type="button"
            onClick={() => setLang("sw")}
            aria-label="Use Swahili"
            aria-pressed={lang === "sw"}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors ${lang === "sw" ? "bg-orange-700 text-white hover:bg-orange-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            SW
          </button>
        </div>
      </div>

      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wide">
        {t.toolkit_title.split(' ')[0]} <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">{t.toolkit_title.split(' ').slice(1).join(' ')}</span>
      </h2>
      
      {/* Service Selector */}
      <div className="flex justify-center gap-2 mb-10 flex-wrap" role="radiogroup" aria-label="Service type">
        <button
          type="button"
          role="radio"
          aria-checked={currentService === "web_dev"}
          onClick={() => setCurrentService("web_dev")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${
            currentService === "web_dev" ? "bg-orange-700 border-orange-800 text-white" : "border-neutral-700 text-neutral-500 hover:border-neutral-400"
          }`}
        >
          <Globe size={14} /> Business Website
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={currentService === "cybersecurity"}
          onClick={() => setCurrentService("cybersecurity")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${
            currentService === "cybersecurity" ? "bg-red-700 border-red-800 text-white" : "border-neutral-700 text-neutral-500 hover:border-neutral-400"
          }`}
        >
          <ShieldAlert size={14} /> Business Security
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={currentService === "lodging_bms"}
          onClick={() => setCurrentService("lodging_bms")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${
            currentService === "lodging_bms" ? "bg-blue-600 border-blue-500 text-white" : "border-neutral-700 text-neutral-500 hover:border-neutral-400"
          }`}
        >
          <Hotel size={14} /> Booking System
        </button>
      </div>

      <div className="flex justify-center gap-4 mb-8 flex-wrap" role="tablist" aria-label="Quotation workspace">
        <button
          type="button"
          id="tab-quote"
          role="tab"
          aria-selected={activeTab === "quote"}
          aria-controls="quotation-panel"
          onClick={() => setActiveTab("quote")}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg border transition-all ${
            activeTab === "quote" ? "bg-neutral-800 border-neutral-600 text-white" : "border-neutral-700 text-neutral-400 hover:border-neutral-500"
          }`}
        >
          <Calculator size={18} /> {t.quote}
        </button>
        <button
          type="button"
          id="tab-discover"
          role="tab"
          aria-selected={activeTab === "discover"}
          aria-controls="quotation-panel"
          onClick={() => setActiveTab("discover")}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg border transition-all ${
            activeTab === "discover" ? "bg-neutral-800 border-neutral-600 text-white" : "border-neutral-700 text-neutral-400 hover:border-neutral-500"
          }`}
        >
          <ClipboardList size={18} /> {t.discovery}
        </button>
        <button
          type="button"
          id="tab-marketing"
          role="tab"
          aria-selected={activeTab === "marketing"}
          aria-controls="quotation-panel"
          onClick={() => setActiveTab("marketing")}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg border transition-all ${
            activeTab === "marketing" ? "bg-neutral-800 border-neutral-600 text-white" : "border-neutral-700 text-neutral-400 hover:border-neutral-500"
          }`}
        >
          <Megaphone size={18} /> {t.tips}
        </button>
      </div>

      <div
        id="quotation-panel"
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === "quote" && quoteResult && (
          <>
            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 shadow-2xl">
              <h3 className="text-xl font-semibold mb-6 flex justify-between items-center">
                <span>{lang === 'sw' ? `${t.project_config} (${serviceData.title})` : `${serviceData.title} ${t.project_config}`}</span>
                <button
                  type="button"
                  onClick={resetConfiguration}
                  className="rounded-md border border-neutral-700 px-3 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
                >
                  Reset
                </button>
              </h3>

              <div className="mb-6">
                <label htmlFor="client-name" className="block text-sm text-neutral-400 mb-2">{t.client_name}</label>
                <input
                  id="client-name"
                  type="text"
                  autoComplete="organization"
                  placeholder={lang === 'sw' ? "Mfano: Hoteli ya Acme" : "For example: Acme Guesthouse"}
                  value={config.clientName}
                  onChange={(e) => setConfig(prev => ({ ...prev, clientName: e.target.value }))}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-md p-2 text-white"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="mb-2 flex min-h-11 items-center justify-between gap-2">
                    <label htmlFor="project-type" className="text-sm text-neutral-400">
                      {currentService === 'lodging_bms' ? t.property_type : t.project_type}
                    </label>
                    <button 
                      type="button"
                      onClick={() => setShowSample(true)}
                      className="text-[10px] text-orange-500 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink size={10} /> {t.view_sample}
                    </button>
                  </div>
                  <select
                    id="project-type"
                    value={config.type}
                    onChange={(e) => setConfig(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-md p-2 text-white"
                  >
                    {Object.keys(serviceData.basePrices).map(k => (
                      <option key={k} value={k}>{serviceData.labels.types[k] || k}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="project-scale" className="block text-sm text-neutral-400 mb-2">
                    {serviceData.labels.scale}
                  </label>
                  <select
                    id="project-scale"
                    value={config.multiplierValue}
                    onChange={(e) => setConfig(prev => ({ ...prev, multiplierValue: e.target.value }))}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-md p-2 text-white"
                  >
                    {Object.keys(serviceData.multipliers[Object.keys(serviceData.multipliers)[0]]).map(k => (
                      <option key={k} value={k}>{serviceData.labels.scaleOptions[k] || k}</option>
                    ))}
                  </select>
                </div>
              </div>

              <h4 className="text-sm font-medium text-neutral-300 mb-4 uppercase tracking-wider">{t.features}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {Object.keys(serviceData.features).map((f) => (
                  <label key={f} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={config.features[f] || false}
                        onChange={() => toggleFeature(f)}
                        className="peer sr-only"
                      />
                      <div className={`h-5 w-10 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-orange-500 peer-focus-visible:ring-offset-2 ${config.features[f] ? (currentService === 'web_dev' ? 'bg-orange-600' : currentService === 'cybersecurity' ? 'bg-red-600' : 'bg-blue-600') : 'bg-neutral-700'}`}></div>
                      <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${config.features[f] ? 'translate-x-5' : ''}`}></div>
                    </div>
                    <span className="text-neutral-400 group-hover:text-neutral-200 transition-colors text-sm">
                      {serviceData.labels.features[f] || f.replace(/_/g, " ")}
                    </span>
                  </label>
                ))}
              </div>

              <h4 className="text-sm font-medium text-neutral-300 mb-4 uppercase tracking-wider">{t.infra}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(serviceData.infrastructure).map(infraKey => (
                  <div key={infraKey}>
                    <label htmlFor={`infrastructure-${infraKey}`} className="block text-xs text-neutral-500 mb-2 uppercase">
                      {serviceData.labels.infrastructure[infraKey] || infraKey}
                    </label>
                    <select
                      id={`infrastructure-${infraKey}`}
                      value={config.infrastructure[infraKey]}
                      onChange={(e) => updateInfra(infraKey, e.target.value)}
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-md p-2 text-white text-sm"
                    >
                      {Object.keys(serviceData.infrastructure[infraKey]).map(opt => (
                        <option key={opt} value={opt}>{serviceData.labels.infrastructureOptions[infraKey]?.[opt] || opt}</option>
                      ))}
                    </select>
                  </div>
                ))}
                {Object.keys(serviceData.monthly).map(monthlyKey => (
                  <div key={monthlyKey}>
                    <label htmlFor={`monthly-${monthlyKey}`} className="block text-xs text-neutral-500 mb-2 uppercase">
                      {serviceData.labels.monthly[monthlyKey] || monthlyKey}
                    </label>
                    <select
                      id={`monthly-${monthlyKey}`}
                      value={config.monthly[monthlyKey]}
                      onChange={(e) => updateMonthly(monthlyKey, e.target.value)}
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-md p-2 text-white text-sm"
                    >
                      {Object.keys(serviceData.monthly[monthlyKey]).map(opt => (
                        <option key={opt} value={opt}>{serviceData.labels.monthlyOptions[monthlyKey]?.[opt] || opt}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 flex flex-col shadow-2xl relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-1 ${currentService === 'web_dev' ? 'bg-orange-600' : currentService === 'cybersecurity' ? 'bg-red-600' : 'bg-blue-600'}`}></div>
              <h3 className="text-xl font-semibold mb-6 flex items-center justify-between">
                <span>{t.estimate}</span>
                <button
                  type="button"
                  onClick={resetConfiguration}
                  className="rounded-md border border-neutral-700 px-3 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white"
                >
                  Reset
                </button>
              </h3>
              
              <div className="grid grid-cols-1 gap-4 mb-8 xl:grid-cols-3">
                <div className={`${currentService === 'web_dev' ? 'bg-orange-900/20 border-orange-800/50' : currentService === 'cybersecurity' ? 'bg-red-900/20 border-red-800/50' : 'bg-blue-900/20 border-blue-800/50'} p-4 rounded-lg text-center border col-span-1 md:col-span-1`}>
                  <div className={`${currentService === 'web_dev' ? 'text-orange-500' : currentService === 'cybersecurity' ? 'text-red-500' : 'text-blue-500'} text-2xl font-bold`}>{fmt(quoteResult.totalOnceOff)}</div>
                  <div className="text-xs text-neutral-300 mt-1 uppercase font-semibold">{t.initial_investment}</div>
                </div>
                <div className="bg-neutral-800 p-4 rounded-lg text-center border border-neutral-700">
                  <div className="text-white text-2xl font-bold">{fmt(quoteResult.monthly)}</div>
                  <div className="text-xs text-neutral-500 mt-1 uppercase tracking-tighter">{t.monthly_ops}</div>
                </div>
                <div className="bg-neutral-800 p-4 rounded-lg text-center border border-neutral-700">
                  <div className="text-white text-2xl font-bold">{fmt(quoteResult.total)}</div>
                  <div className="text-xs text-neutral-500 mt-1 uppercase tracking-tighter">{t.total_life}</div>
                </div>
              </div>

              <div className="flex-grow">
                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                  {/* One-time Implementation Breakdown */}
                  <div>
                    <h4 className="text-[10px] font-bold text-neutral-500 mb-2 uppercase tracking-widest">{t.breakdown}</h4>
                    {quoteResult.breakdown.map((item, idx) => (
                      <div key={idx} className="mb-1 flex min-w-0 justify-between gap-3 text-xs text-neutral-400">
                        <span className="min-w-0 break-words capitalize">{item.name}</span>
                        <span className="shrink-0 font-mono tabular-nums">{fmt(item.price)}</span>
                      </div>
                    ))}
                    {quoteResult.setupBreakdown.map((item, idx) => (
                      <div key={idx} className="mb-1 flex min-w-0 justify-between gap-3 text-xs text-neutral-400">
                        <span className="min-w-0 break-words capitalize">{item.name}</span>
                        <span className="shrink-0 font-mono tabular-nums">{fmt(item.price)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Monthly Recurring Breakdown */}
                  <div className="border-t border-neutral-800 pt-3">
                    <h4 className="text-[10px] font-bold text-neutral-500 mb-2 uppercase tracking-widest">{t.monthly_breakdown}</h4>
                    {quoteResult.monthlyBreakdown.map((item, idx) => (
                      <div key={idx} className="mb-1 flex min-w-0 justify-between gap-3 text-xs text-neutral-400">
                        <span className="min-w-0 break-words capitalize">{item.name}</span>
                        <span className="shrink-0 font-mono tabular-nums">{fmt(item.price)}/mo</span>
                      </div>
                    ))}
                    <div className="mt-2 flex min-w-0 justify-between gap-3 border-t border-neutral-800 pt-2 text-sm font-bold italic text-neutral-300">
                      <span>{t.recurring}</span>
                      <span className="shrink-0 font-mono tabular-nums">{fmt(quoteResult.monthly)}/mo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Value Proposition Section */}
              <div className="mt-6 p-4 bg-orange-900/10 border border-orange-800/30 rounded-lg">
                <h4 className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-1">{t.roi_title}</h4>
                <p className="text-xs text-neutral-400 leading-relaxed italic">
                  &ldquo;{quoteResult.roi_statement}&rdquo;
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={sendToWhatsApp}
                  className={`${currentService === 'web_dev' ? 'bg-orange-700 hover:bg-orange-800' : currentService === 'cybersecurity' ? 'bg-red-700 hover:bg-red-800' : 'bg-blue-700 hover:bg-blue-800'} text-white font-medium py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2`}
                >
                  <Megaphone size={18} /> {t.send_whatsapp}
                </button>
                <button
                  type="button"
                  onClick={copyQuote}
                  className="rounded-lg border border-neutral-700 px-5 py-3 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:bg-neutral-800"
                >
                  Copy summary
                </button>
              </div>
              
              <p className="text-[9px] text-neutral-600 mt-4 text-center italic">
                This is an estimate; the final price will be confirmed after we discuss your project.
              </p>
            </div>
          </>
        )}

        {activeTab === "discover" && (
          <div className="lg:col-span-2 bg-neutral-900 rounded-xl p-8 border border-neutral-800 shadow-xl">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <ClipboardList className={currentService === 'web_dev' ? 'text-orange-500' : currentService === 'cybersecurity' ? 'text-red-500' : 'text-blue-500'} /> 
              {serviceData.title} Discovery
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <h4 className="text-neutral-200 font-bold mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
                  {currentService === 'lodging_bms' ? "Current Situation" : "Strategic Objectives"}
                </h4>
                <ul className="space-y-4">
                  {(currentService === 'lodging_bms' ? [
                    "How do you currently keep track of reservations?",
                    "Do you ever miss a booking or reserve the same room twice?",
                    "How do guests usually find and contact you?",
                    "What takes the most time when managing rooms and guest details?"
                  ] : [
                    currentService === 'web_dev' ? "What should customers be able to do on your website?" : "Which business information or services are most important to protect?",
                    currentService === 'web_dev' ? "Who are your main customers, and what do they need to know?" : "Are there any customer, legal, or industry requirements to keep in mind?",
                    "When would you like the work to be ready?"
                  ]).map((q, i) => (
                    <li key={i} className={`text-neutral-400 bg-neutral-800/50 p-4 rounded-lg border-l-2 ${currentService === 'web_dev' ? 'border-orange-700' : currentService === 'cybersecurity' ? 'border-red-700' : 'border-blue-700'}`}>
                      {q}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h4 className="text-neutral-200 font-bold mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
                  {currentService === 'lodging_bms' ? "Features & Priorities" : "How Your Business Works"}
                </h4>
                <ul className="space-y-4">
                  {(currentService === 'lodging_bms' ? [
                    "What is the biggest challenge with bookings today?",
                    "Would you like guests to book online?",
                    "Would you like guests to pay by M-Pesa?",
                    "How many rooms do you manage?"
                  ] : [
                    currentService === 'web_dev' ? "Do you already have a website, logo, or photos to use?" : "Have you had any security concerns or incidents before?",
                    "Who will help make decisions about the project?",
                    "Is there a date or event you need to be ready for?"
                  ]).map((q, i) => (
                    <li key={i} className={`text-neutral-400 bg-neutral-800/50 p-4 rounded-lg border-l-2 ${currentService === 'web_dev' ? 'border-orange-700' : currentService === 'cybersecurity' ? 'border-red-700' : 'border-blue-700'}`}>
                      {q}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        )}

        {activeTab === "marketing" && (
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(currentService === 'lodging_bms' ? [
              {
                title: "Start With Daily Operations",
                desc: "The system should make reservations easier to record, update, check, and report.",
                icon: "✓"
              },
              {
                title: "Review it on Your Phone",
                desc: "A responsive system lets staff add and check bookings wherever they are working.",
                icon: "📱"
              },
              {
                title: "Choose a Practical Starting Point",
                desc: "Begin with essential booking features, then add payments or direct online bookings as the business grows.",
                icon: "✓"
              },
              {
                title: "Understand the Long-term Benefit",
                desc: "Fewer missed bookings and better records can reduce avoidable losses and save staff time.",
                icon: "✓"
              },
              {
                title: "Stay Connected",
                desc: "WhatsApp follow-up keeps the conversation convenient and makes the quotation easy to review.",
                icon: "💬"
              },
              {
                title: "Test the Right Features",
                desc: "A short demonstration should focus on room availability, booking entry, guest records, and reporting.",
                icon: "✓"
              }
            ] : [
              {
                title: currentService === 'web_dev' ? "Measure the Business Value" : "Understand the Security Risk",
                desc: currentService === 'web_dev' ? "Choose features that support enquiries, sales, or bookings and make the website easier for customers to use." : "Review the systems and information that need protection, then agree on the most important security priorities.",
                icon: "✓"
              },
              {
                title: "Review the Estimate Together",
                desc: "Compare the options, upfront price, and any monthly costs before deciding what suits your business.",
                icon: "✓"
              },
              {
                title: "Plan Ongoing Support",
                desc: "Choose support that fits your budget and the help you would like after launch.",
                icon: "✓"
              }
            ]).map((tip, idx) => (
              <div key={idx} className={`bg-neutral-900 border border-neutral-800 p-6 rounded-xl transition-all hover:shadow-lg ${currentService === 'web_dev' ? 'hover:border-orange-900' : currentService === 'cybersecurity' ? 'hover:border-red-900' : 'hover:border-blue-900'}`}>
                <div className="text-3xl mb-4">{tip.icon}</div>
                <h4 className="text-lg font-semibold mb-2">{tip.title}</h4>
                <p className="text-sm text-neutral-400 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio Sample Modal */}
      {showSample && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowSample(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-modal-title"
            className="bg-neutral-900 border border-neutral-800 rounded-2xl max-h-[90vh] max-w-lg w-full overflow-y-auto shadow-2xl"
          >
            <div className="relative h-48 w-full bg-neutral-800 sm:h-64">
              <img 
                src={serviceData.basePrices[config.type]?.sample} 
                alt={`Example of a ${serviceData.labels.types[config.type] || config.type}`}
                className="w-full h-full object-cover"
              />
              <button 
                type="button"
                onClick={() => setShowSample(false)}
                aria-label="Close sample"
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/80 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <h4 id="sample-modal-title" className="text-xl font-bold mb-2">{t.sample_of} {serviceData.labels.types[config.type] || config.type}</h4>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                {serviceData.basePrices[config.type]?.desc}
              </p>
              <div className="flex justify-end">
                <button 
                  onClick={() => setShowSample(false)}
                  className="px-6 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors"
                >
                  {t.got_it}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuotationTool;