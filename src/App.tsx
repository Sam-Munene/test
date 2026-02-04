import { useState } from "react";
import { SettingForm } from "./SettingForm";
import type {  InferConfigType } from "./types";
import { SAMPLE_OBJECT_CONFIG } from "./configs"


function App() { 

  const [value, setValue] = useState<InferConfigType <typeof SAMPLE_OBJECT_CONFIG>>(30);
  return (
    <div className="mx-auto max-w-2xl p-6 ">
      <h1 className="text-2xl font-bold">My Settings Form</h1>


      <SettingForm config={SAMPLE_OBJECT_CONFIG} value={value} onChange={setValue} />

      <div className="rounded-lg bg-slate-900 p-4 text-slate-100 ">
        {JSON.stringify(value)}
      </div>


    </div>
  );
}

export default App;
