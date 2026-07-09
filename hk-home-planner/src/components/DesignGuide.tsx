"use client";

import { guideSteps } from "@/data/furniture";

interface DesignGuideProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export default function DesignGuide({
  currentStep,
  onStepChange,
}: DesignGuideProps) {
  const step = guideSteps.find((s) => s.id === currentStep) || guideSteps[0];

  return (
    <div className="space-y-4">
      <div className="flex gap-1">
        {guideSteps.map((s) => (
          <button
            key={s.id}
            onClick={() => onStepChange(s.id)}
            className={`h-2 flex-1 rounded-full transition-all ${
              s.id <= currentStep ? "bg-blue-500" : "bg-stone-200"
            }`}
          />
        ))}
      </div>

      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-4 border border-blue-100">
        <div className="mb-1 text-xs font-medium text-blue-600">
          步驟 {step.id} / {guideSteps.length}
        </div>
        <h3 className="text-lg font-bold text-stone-800">{step.title}</h3>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed">
          {step.description}
        </p>
      </div>

      <ul className="space-y-2">
        {step.tips.map((tip, i) => (
          <li
            key={i}
            className="flex gap-2 text-sm text-stone-600"
          >
            <span className="text-blue-500 shrink-0">💡</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-between pt-2">
        <button
          onClick={() => onStepChange(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 disabled:opacity-30"
        >
          ← 上一步
        </button>
        <button
          onClick={() =>
            onStepChange(Math.min(guideSteps.length, currentStep + 1))
          }
          disabled={currentStep === guideSteps.length}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-30"
        >
          下一步 →
        </button>
      </div>
    </div>
  );
}
