interface VitalInfoSectionProps {
  label: string;
}

export function VitalInfoSection({ label }: VitalInfoSectionProps) {
  return (
    <div className="mt-2 p-3 bg-slate-50 rounded-lg h-[140px] overflow-y-auto scrollbar-hide">
      <h4 className="text-slate-900 mb-2 text-sm">Understanding Your {label}</h4>
      {label === "Heart Rate" && (
        <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Target Zone (60-100 bpm)</p>
            <p className="break-words">This is a healthy resting heart rate for most adults.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">High (100-120 bpm)</p>
            <p className="break-words">Elevated heart rate. May indicate stress, dehydration,<br />or mild exertion. Monitor closely.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Dangerous (&gt;120 bpm)</p>
            <p className="break-words">Very high resting heart rate. Contact your healthcare<br />provider if this persists or you experience symptoms<br />like chest pain or dizziness.</p>
          </div>
        </div>
      )}
      {label === "Blood Pressure" && (
        <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Normal (&lt;120/80 mmHg)</p>
            <p className="break-words">Healthy blood pressure range. Maintain through diet,<br />exercise, and stress management.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Elevated/High (120-140 mmHg)</p>
            <p className="break-words">Blood pressure is higher than ideal. Consider lifestyle<br />changes and consult your doctor.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Very High (&gt;140/90 mmHg)</p>
            <p className="break-words">Hypertension. Contact your healthcare provider.<br />May require medication and lifestyle modifications.</p>
          </div>
        </div>
      )}
      {label === "Blood Sugar" && (
        <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Normal (70-140 mg/dL)</p>
            <p className="break-words">Healthy blood sugar range for most adults. Maintain<br />through balanced diet and regular activity.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Elevated (140-180 mg/dL)</p>
            <p className="break-words">Blood sugar is higher than target. Monitor closely<br />and consider dietary adjustments.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">High (&gt;180 mg/dL)</p>
            <p className="break-words">Hyperglycemia. Contact your healthcare provider.<br />May need insulin adjustment or immediate medical<br />attention.</p>
          </div>
        </div>
      )}
      {label === "Blood Oxygen" && (
        <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Normal (95-100%)</p>
            <p className="break-words">Healthy oxygen saturation. Your body is getting<br />adequate oxygen supply.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Low (90-95%)</p>
            <p className="break-words">Below optimal range. May indicate respiratory issues.<br />Monitor closely and consult your doctor if persistent.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Critical (&lt;90%)</p>
            <p className="break-words">Dangerously low oxygen levels. Seek immediate medical<br />attention. May require supplemental oxygen.</p>
          </div>
        </div>
      )}
      {label === "Temperature" && (
        <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Normal (36.1-37.2°C)</p>
            <p className="break-words">Healthy body temperature range. Normal variation<br />throughout the day is expected.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Elevated (37.2-38°C)</p>
            <p className="break-words">Slightly elevated temperature. May indicate mild infection<br />or inflammation. Monitor for other symptoms.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">Fever (&gt;38°C)</p>
            <p className="break-words">Body is fighting infection. Stay hydrated, rest, and contact<br />your healthcare provider if fever persists or worsens.</p>
          </div>
        </div>
      )}
      {label === "Sleep Pattern" && (
        <div className="space-y-3 text-slate-700 text-xs">
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">N0 (Awake)</p>
            <p className="break-words">Periods of wakefulness during the sleep cycle. Frequent awakenings may indicate sleep disruption common in dementia patients.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">N1 (Light Sleep)</p>
            <p className="break-words">Transition phase between wakefulness and sleep. Easily disrupted, lasts only a few minutes. This is the lightest stage of sleep.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">N2 (Light Sleep)</p>
            <p className="break-words">True sleep begins. Body temperature drops and heart rate slows. Most sleep time is typically spent in this phase.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">N3 (Deep Sleep)</p>
            <p className="break-words">Restorative deep sleep essential for physical recovery and immune function. This phase is often reduced in patients with dementia.</p>
          </div>
          <div className="break-words">
            <p className="font-semibold mb-1 break-words">REM Sleep</p>
            <p className="break-words">Dream sleep critical for memory consolidation and cognitive function. REM sleep is often significantly disrupted in patients with Alzheimer's and Lewy body dementia.</p>
          </div>
        </div>
      )}
    </div>
  );
}