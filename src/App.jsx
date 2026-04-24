import { useState } from "react";
import IntroCard from "./components/IntroCard";
import CakeSection from "./components/CakeSection";
import MessageCard from "./components/MessageCard";
import GallerySection from "./components/GallerySection";
import FinalSection from "./components/FinalSection";

function App() {
  const [step, setStep] = useState(1);

  return (
    <main className="app">
      {step === 1 && <IntroCard onStart={() => setStep(2)} />}
      {step === 2 && <CakeSection onContinue={() => setStep(3)} />}
      {step === 3 && <MessageCard onNext={() => setStep(4)} />}
      {step === 4 && <GallerySection onNext={() => setStep(5)} />}
      {step === 5 && <FinalSection />}
    </main>
  );
}

export default App;