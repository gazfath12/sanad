import React from 'react';
import { SanadProvider, useSanad } from './context/SanadContext';
import { BerandaScreen } from './screens/BerandaScreen';
import { ChatbotScreen } from './screens/ChatbotScreen';
import { MadrasahScreen } from './screens/MadrasahScreen';
import { PeriksaScreen } from './screens/PeriksaScreen';
import { PohonSanadScreen } from './screens/PohonSanadScreen';
import { PrivasiScreen } from './screens/PrivasiScreen';
import { ProfilScreen } from './screens/ProfilScreen';
import { RadarScreen } from './screens/RadarScreen';
import { RemAdabModal } from './screens/RemAdabModal';
import { SplashScreen } from './screens/SplashScreen';

const ScreenRouter: React.FC = () => {
  const { screen } = useSanad();

  switch (screen) {
    case 'splash':
      return <SplashScreen />;
    case 'beranda':
      return <BerandaScreen />;
    case 'periksa':
      return <PeriksaScreen />;
    case 'pohon-sanad':
      return <PohonSanadScreen />;
    case 'chatbot':
      return <ChatbotScreen />;
    case 'radar':
      return <RadarScreen />;
    case 'madrasah':
      return <MadrasahScreen />;
    case 'profil':
      return <ProfilScreen />;
    case 'privasi':
      return <PrivasiScreen />;
    default:
      return <BerandaScreen />;
  }
};

export function App() {
  return (
    <SanadProvider>
      <div className="min-h-screen w-full bg-[#F5F4EF] flex items-center justify-center sm:py-6">
        <div className="relative w-full max-w-[430px] h-screen sm:h-[844px] sm:max-h-[92vh] bg-white sm:rounded-[28px] sm:shadow-[0_12px_40px_rgba(23,40,27,0.14)] sm:border sm:border-[#CFE3D2] flex flex-col overflow-hidden">
          <ScreenRouter />
          <RemAdabModal />
        </div>
      </div>
    </SanadProvider>
  );
}

export default App;
