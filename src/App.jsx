// src/App.jsx
import React, { useState } from 'react';
import { calculateLifeDesign } from './calculator';
import { Play, ChevronRight, Activity, Wallet, Target, Clock, ArrowRight, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState(0); 
  const [inputs, setInputs] = useState({
    age: '', currentAsset: '', financialIncome: '', rentIncome: '', otherIncome: '', 
    livingExpense: '', monthlyAddition: '', targetIncome: '', investType: '균형형'
  });
  const [result, setResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleCalculate = () => {
    setStep(3); // 로딩 화면
    const calcResult = calculateLifeDesign(inputs);
    setResult(calcResult);
    setTimeout(() => { setStep(4); }, 1500);
  };

  // 단계별 진단 및 제안 문구 [cite: 264, 606, 663-678]
  const getStageContent = (freedom) => {
    if (freedom < 31) return {
      title: "준비 시작 단계", color: "text-blue-400",
      desc: "금융소득이 아직 생활비에 미치지 못하지만, 구조를 설계하면 방향이 분명해집니다.",
      actions: ["월 필수생활비부터 정확히 파악해 보세요.", "인컴의 현재 구조를 숫자로 정리해 보세요.", "불안을 줄이기 위해 하루 루틴을 안정화하세요."]
    };
    if (freedom < 71) return {
      title: "전환 준비 단계", color: "text-yellow-400",
      desc: "이미 일부 기반은 만들어져 있습니다. 이제 자산과 루틴을 연결할 때입니다.",
      actions: ["목표 월인컴을 구체적으로 정해 보세요.", "인컴 흐름을 대시보드 형태로 연결해 보세요.", "퇴직 후 하루 구조를 주간 단위로 설계하세요."]
    };
    if (freedom < 100) return {
      title: "전환 단계", color: "text-orange-400",
      desc: "숫자와 구조가 움직이기 시작했습니다. 지속 가능한 운영 방식을 만드세요.",
      actions: ["현금흐름의 안정성을 먼저 점검해 보세요.", "루틴과 자산관리를 시스템으로 묶으세요.", "AI를 활용해 관리 업무를 줄여 보세요."]
    };
    return {
      title: "기본 자유 확보", color: "text-emerald-400",
      desc: "단순히 버티는 삶이 아니라, 주도적으로 삶을 선택할 수 있는 단계입니다.",
      actions: ["삶의 우선순위를 다시 설계해 보세요.", "시간의 자유를 성장과 연결로 바꿔 보세요.", "나만의 운영 체계를 외부로 확장해 보세요."]
    };
  };

  // --- 0. 랜딩 --- [cite: 410, 416]
  if (step === 0) return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-8 border border-slate-700 shadow-lg">
        <Activity className="w-8 h-8 text-yellow-500" />
      </div>
      <h2 className="text-yellow-500 font-bold text-sm mb-4 tracking-widest">나다운 삶 설계 시뮬레이터</h2>
      <h1 className="text-3xl font-extrabold leading-tight mb-6">AI와 함께 보는<br/>제2의 월급·시간의 자유·삶의 구조</h1>
      <div className="w-full max-w-sm bg-[#161B28] p-6 rounded-2xl border border-slate-800 space-y-4 mb-8 text-left text-slate-300">
        <div className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 개인정보 없이 3분 체험</div>
        <div className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 인컴 구조 세부 분석</div>
        <div className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 맞춤 행동 제안 확인</div>
      </div>
      <button onClick={() => setStep(1)} className="w-full max-w-sm bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold py-4 rounded-xl text-lg flex justify-center items-center gap-2">
        <Play className="w-5 h-5 fill-current" /> 내 삶 설계해보기
      </button>
    </div>
  );

  // --- 1. 입력 1 (인컴 세분화 반영) --- [cite: 451, 463]
  if (step === 1) return (
    <div className="min-h-screen bg-[#0B0F19] text-white p-6 flex flex-col items-center">
      <div className="w-full max-w-md space-y-6">
        <div className="mb-8"><p className="text-yellow-500 font-bold text-sm mb-2">현재 상태 입력 (1/2)</p><h2 className="text-2xl font-bold">지금 나의 자산과 인컴 구조를<br/>알려주세요.</h2></div>
        <div className="space-y-4">
          <InputCard label="현재 나이" name="age" value={inputs.age} onChange={handleInputChange} placeholder="예: 52" />
          <InputCard label="투자 가능 금융자산 (만원)" name="currentAsset" value={inputs.currentAsset} onChange={handleInputChange} placeholder="예: 10000" sub="예금·주식 등 운용 가능 자산" />
          <div className="p-5 bg-[#161B28] rounded-2xl border border-slate-800 space-y-4">
            <p className="text-sm font-bold text-yellow-500">월 수입 상세 (만원)</p>
            <MiniInput label="금융소득 (배당·이자)" name="financialIncome" value={inputs.financialIncome} onChange={handleInputChange} />
            <MiniInput label="임대소득 (월세 등)" name="rentIncome" value={inputs.rentIncome} onChange={handleInputChange} />
            <MiniInput label="기타 소득" name="otherIncome" value={inputs.otherIncome} onChange={handleInputChange} />
          </div>
          <InputCard label="월 필수생활비 (만원)" name="livingExpense" value={inputs.livingExpense} onChange={handleInputChange} placeholder="예: 300" />
        </div>
        <button onClick={() => setStep(2)} className="w-full bg-yellow-500 text-slate-900 font-bold py-4 rounded-xl flex justify-center items-center gap-2 mt-4">다음으로 <ArrowRight className="w-5 h-5" /></button>
      </div>
    </div>
  );

  // --- 2. 입력 2 --- [cite: 488, 509]
  if (step === 2) return (
    <div className="min-h-screen bg-[#0B0F19] text-white p-6 flex flex-col items-center text-left">
      <div className="w-full max-w-md space-y-6">
        <div className="mb-8"><p className="text-yellow-500 font-bold text-sm mb-2">목표와 성향 입력 (2/2)</p><h2 className="text-2xl font-bold">원하는 삶의 구조를<br/>숫자로 그려보세요.</h2></div>
        <div className="space-y-4">
          <InputCard label="매월 추가 투자액 (만원)" name="monthlyAddition" value={inputs.monthlyAddition} onChange={handleInputChange} placeholder="예: 150" />
          <InputCard label="목표 월인컴 (만원)" name="targetIncome" value={inputs.targetIncome} onChange={handleInputChange} placeholder="예: 450" />
          <div className="space-y-3 pt-2">
            <p className="text-sm font-semibold text-slate-300">운영 성향 선택</p>
            {['안정형', '균형형', '성장형'].map(type => (
              <button key={type} onClick={() => setInputs(p => ({...p, investType: type}))} className={`w-full p-4 rounded-xl border text-left transition ${inputs.investType === type ? 'border-yellow-500 bg-[#1e2536]' : 'border-slate-800 bg-[#161B28] opacity-60'}`}>
                <span className="font-bold">{type}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={() => setStep(1)} className="w-1/3 bg-slate-800 py-4 rounded-xl font-bold">이전</button>
          <button onClick={handleCalculate} className="w-2/3 bg-yellow-500 text-slate-900 py-4 rounded-xl font-bold">결과 확인</button>
        </div>
      </div>
    </div>
  );

  // --- 3. 로딩 --- [cite: 548, 560]
  if (step === 3) return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-xl font-bold">당신의 숫자로 삶의 구조를 해석 중입니다</h2>
    </div>
  );

  // --- 4. 결과 --- [cite: 564, 576]
  if (step === 4 && result) {
    const stage = getStageContent(result.freedomPercent);
    return (
      <div className="min-h-screen bg-[#0B0F19] text-white p-6 flex flex-col items-center font-sans text-left">
        <div className="w-full max-w-md space-y-6 pb-12">
          <div className="text-center py-6 space-y-2">
            <div className={`text-2xl font-extrabold ${stage.color}`}>지금은 '{stage.title}'입니다</div>
            <p className="text-slate-400 text-sm leading-relaxed">{stage.desc}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ResultCard icon={<Activity />} label="현재 자유도" value={result.freedomPercent} unit="%" />
            <ResultCard icon={<Wallet />} label="예상 월인컴" value={result.expectedMonthlyIncome.toLocaleString()} unit="만" />
            <ResultCard icon={<Target />} label="목표 부족분" value={result.shortFallIncome.toLocaleString()} unit="만" />
            <ResultCard icon={<Clock />} label="도달 예상" value={result.yearsToTarget >= 999 ? '불가' : `약 ${result.yearsToTarget}`} unit={result.yearsToTarget < 999 ? "년" : ""} highlight />
          </div>
          <div className="bg-[#161B28] p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-300 flex justify-between">시간의 자유 게이지 <span className="text-yellow-500">{result.freedomPercent}%</span></h3>
            <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden flex">
              <div className="bg-gradient-to-r from-blue-500 via-yellow-400 to-emerald-500 h-full transition-all duration-1000" style={{ width: `${Math.min(result.freedomPercent, 100)}%` }}></div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-yellow-500 flex items-center gap-2"><AlertCircle className="w-5 h-5" /> 지금 필요한 3가지</h3>
            <div className="bg-[#161B28] p-6 rounded-2xl border border-slate-800 space-y-4 text-sm text-slate-300">
              {stage.actions.map((act, i) => <div key={i} className="flex gap-3 items-start"><span className="w-5 h-5 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold">{i+1}</span><p className="flex-1">{act}</p></div>)}
            </div>
          </div>
          <div className="pt-6">
            <button onClick={() => setStep(0)} className="w-full bg-[#161B28] border border-slate-700 py-4 rounded-xl text-slate-300 flex justify-center items-center gap-2"><RotateCcw className="w-5 h-5" /> 다시 입력하기</button>
          </div>
        </div>
      </div>
    );
  }
}

// 보조 컴포넌트들
const InputCard = ({ label, sub, ...props }) => (
  <div className="p-5 bg-[#161B28] rounded-2xl border border-slate-800 focus-within:border-yellow-500/50 transition text-left">
    <label className="block text-sm font-semibold text-slate-300 mb-1">{label}</label>
    {sub && <p className="text-[10px] text-slate-500 mb-2">{sub}</p>}
    <input {...props} type="number" className="w-full bg-transparent text-xl text-white outline-none placeholder-slate-600" />
  </div>
);

const MiniInput = ({ label, ...props }) => (
  <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-left">
    <label className="text-xs text-slate-400">{label}</label>
    <div className="flex items-center gap-1"><input {...props} type="number" className="bg-transparent text-right text-white outline-none w-20 text-sm" /><span className="text-[10px] text-slate-600">만</span></div>
  </div>
);

const ResultCard = ({ icon, label, value, unit, highlight }) => (
  <div className={`p-4 rounded-2xl border border-slate-800 flex flex-col justify-between h-24 ${highlight ? 'bg-[#1e2536] border-yellow-500/30 shadow-lg' : 'bg-[#161B28]'}`}>
    <div className={`flex items-center gap-2 text-xs ${highlight ? 'text-yellow-500' : 'text-slate-400'}`}>{React.cloneElement(icon, {size: 14})} {label}</div>
    <div className={`text-2xl font-bold ${highlight ? 'text-yellow-500' : 'text-white'}`}>{value}<span className="text-sm font-normal opacity-50 ml-1">{unit}</span></div>
  </div>
);