
import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_DATA, DESTINATION_OPTIONS } from './constants';
import { DriverSchedule } from './types';

const Header: React.FC = () => (
  <header className="emerald-gradient text-white pt-12 pb-24 md:pt-20 md:pb-32 px-4 text-center relative overflow-hidden">
    {/* تأثيرات خلفية خفيفة */}
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
    </div>

    <div className="max-w-4xl mx-auto relative z-10">
      <h1 className="text-3xl md:text-6xl font-bold mb-6 tracking-tight leading-tight whitespace-nowrap">
        مواعيد مواصلات بنا أبو صير
      </h1>
      <div className="flex items-center justify-center gap-4 text-emerald-50 text-xl md:text-3xl font-medium mt-2">
        <span>من القرية</span>
        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
          <i className="fa-solid fa-arrow-left text-white text-sm md:text-lg"></i>
        </div>
        <span>القاهرة</span>
      </div>
    </div>
  </header>
);



const StatCard: React.FC<{ icon: string; label: string; value: string | number; colorClass: string }> = ({ icon, label, value, colorClass }) => (
  <div className="bg-white rounded-[2rem] p-6 shadow-md border border-gray-100 flex items-center gap-5 transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 cursor-default relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/20 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500`}></div>
    <div className={`${colorClass} w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg relative z-10 group-hover:rotate-12 transition-transform duration-300`}>
      <i className={`fa-solid ${icon} text-2xl`}></i>
    </div>
    <div className="relative z-10">
      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1 opacity-80">{label}</p>
      <p className="text-2xl font-black text-gray-800 tracking-tight">{value}</p>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-50 py-8 px-4 mt-8 text-center">
    <div className="max-w-4xl mx-auto">
      <div className="mb-10">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 text-2xl">
          <i className="fa-solid fa-heart"></i>
        </div>
        <p className="text-gray-800 font-bold text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto">
          "هذا العمل أُهدي لخدمة أهل قرية بنا أبو صير،<br />سائلين المولى عز وجل القبول"
        </p>
        <p className="text-gray-500 text-sm mt-6 font-medium bg-gray-50 inline-block px-4 py-2 rounded-full border border-gray-100">
          <i className="fa-regular fa-lightbulb text-yellow-500 ml-2"></i>
          نرحب بمقترحاتكم وأرائكم لتطوير المنصة دائمًا
        </p>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-8 w-2/3 mx-auto"></div>

      <div className="flex flex-col items-center justify-center gap-4 text-sm text-gray-500 font-medium">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-code text-emerald-500"></i>
          <span>تطوير:</span>
          <span className="text-gray-900 font-bold">سامح الرشيدي</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="https://wa.me/201023160657" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all duration-300" title="واتساب">
            <i className="fa-brands fa-whatsapp text-xl"></i>
          </a>
          <a href="https://samehreda.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300" title="الموقع الشخصي">
            <i className="fa-solid fa-globe text-xl"></i>
          </a>
          <a href="https://www.facebook.com/SAME7.REDAA/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300" title="فيسبوك">
            <i className="fa-brands fa-facebook-f text-xl"></i>
          </a>
        </div>
        <p className="text-xs text-gray-400 mt-2 font-normal">
          لطلب تصميم موقعك الخاص أو نظام كاشير متكامل لنشاطك التجاري
        </p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [filterDestination, setFilterDestination] = useState('ALL');
  const [currentTime, setCurrentTime] = useState(new Date());

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const filteredData = useMemo(() => {
    return INITIAL_DATA.filter((driver) => {
      if (filterDestination === 'ALL') return true;
      return driver.destination.includes(filterDestination);
    });
  }, [filterDestination]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[100px] animate-pulse delay-700"></div>
        </div>

        <div className="text-center relative z-10">
          <div className="relative mb-8">
            <div className="w-28 h-28 bg-white/10 rounded-full flex items-center justify-center mx-auto backdrop-blur-md border border-white/20 shadow-2xl animate-bounce">
              <i className="fa-solid fa-van-shuttle text-5xl text-emerald-300"></i>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-black/20 blur-sm rounded-full animate-pulse"></div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 drop-shadow-lg">
            بنا أبو صير
          </h1>

          <div className="w-64 h-1.5 bg-white/10 rounded-full mx-auto overflow-hidden mt-6">
            <div className="h-full bg-emerald-400 rounded-full animate-[loading_2s_ease-in-out_infinite] w-1/2 mx-auto"></div>
          </div>

          <p className="text-emerald-200/80 mt-4 text-sm font-medium tracking-widest uppercase">
            جاري تجهيز المواعيد...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <Header />

      <main className="flex-grow max-w-6xl mx-auto w-full px-4 -mt-16 md:-mt-20 mb-12 relative z-20">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon="fa-clock"
            label="الوقت الآن"
            value={currentTime.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
            colorClass="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            icon="fa-map-location-dot"
            label="الوجهات النشطة"
            value="4 خطوط"
            colorClass="bg-blue-50 text-blue-600"
          />
          <StatCard
            icon="fa-van-shuttle"
            label="إجمالي المواعيد"
            value={`${filteredData.length} موعد`}
            colorClass="bg-orange-50 text-orange-600"
          />
        </div>

        {/* Professional Filters */}
        <div className="bg-white rounded-[2rem] shadow-xl p-4 md:p-8 mb-8 border border-gray-50 flex flex-col items-center">
          <h2 className="text-gray-900 text-lg md:text-xl font-bold mb-8 flex items-center gap-3">
            <span className="w-10 h-1 bg-emerald-500 rounded-full"></span>
            اختر وجهتك لعرض المواعيد
            <span className="w-10 h-1 bg-emerald-500 rounded-full"></span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {DESTINATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilterDestination(opt.value)}
                className={`px-6 md:px-8 py-3 rounded-2xl text-sm md:text-base font-bold transition-all duration-300 transform relative overflow-hidden group ${filterDestination === opt.value
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-white border-2 border-transparent hover:border-emerald-100 text-gray-600 hover:text-emerald-600 hover:shadow-md hover:-translate-y-0.5'
                  }`}
              >
                <span className={`absolute inset-0 w-full h-full bg-white/20 group-hover:scale-x-100 transition-transform origin-left duration-500 ${filterDestination === opt.value ? 'scale-x-100' : 'scale-x-0'}`}></span>
                <div className="flex items-center gap-2 relative z-10">
                  <i className={`fa-solid ${opt.value === 'ALL' ? 'fa-globe' : 'fa-location-dot'} ${filterDestination === opt.value ? 'text-emerald-100' : 'text-emerald-500 opacity-70'} group-hover:rotate-12 transition-transform duration-300`}></i>
                  {opt.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredData.length > 0 ? (
            filteredData.map((driver) => (
              <div key={driver.id} className="bg-white rounded-2xl shadow-sm border border-emerald-500 p-5 flex flex-col hover:shadow-xl hover:border-emerald-400 hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[100%] -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[1.25rem] bg-emerald-50 text-emerald-700 flex items-center justify-center text-3xl font-bold group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-inner">
                      {driver.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-emerald-700 transition-colors">{driver.name}</h3>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/50 text-emerald-600 font-bold text-xs">
                        <i className="fa-solid fa-map-pin"></i>
                        {driver.destination}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-grow space-y-4 mb-8">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100/50 group-hover:bg-emerald-50 group-hover:border-emerald-100 transition-all duration-500">
                    <div className="flex items-center gap-3">
                      <i className="fa-solid fa-clock text-emerald-500 opacity-60"></i>
                      <span className="text-sm font-bold text-gray-500">وقت التحرك:</span>
                    </div>
                    <span className="text-lg font-bold text-gray-800">{driver.departureTime}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 border border-gray-100/50 group-hover:bg-emerald-50 group-hover:border-emerald-100 transition-all duration-500">
                    <div className="flex items-center gap-3">
                      <i className="fa-solid fa-calendar-day text-emerald-500 opacity-60"></i>
                      <span className="text-sm font-bold text-gray-500">أيام العمل:</span>
                    </div>
                    <span className="text-sm font-bold text-gray-700">{driver.days}</span>
                  </div>
                </div>

                <a
                  href={`tel:${driver.phone}`}
                  className="w-full bg-emerald-600 text-white py-5 rounded-[1.5rem] flex items-center justify-center gap-4 text-base font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:shadow-emerald-200 active:scale-95 transition-all"
                >
                  <i className="fa-solid fa-phone-volume"></i>
                  اتصال مباشر بالسائق
                </a>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center glass-effect rounded-[3rem] border-2 border-dashed border-gray-100">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <i className="fa-solid fa-van-shuttle text-4xl"></i>
              </div>
              <p className="text-xl font-bold text-gray-400">نعتذر، لا توجد مواعيد متاحة لهذه الوجهة حالياً</p>
            </div>
          )}
        </div>
      </main>



      <Footer />
    </div>
  );
};

export default App;
