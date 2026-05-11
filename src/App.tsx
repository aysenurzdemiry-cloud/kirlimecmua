import React from 'react';
import { ScrollyTelling } from './components/ScrollyTelling';
import { Menu, Search, Share2 } from 'lucide-react';

export default function App() {
  const steps = [
    {
      id: "step-1",
      title: "Türk Televizyon Tarihinin Unutulmaz Anı",
      content: "Hande Ataizi ile Sevda Demirel arasında yıllar önce 'İki Kere Kiki' programında yaşanan o meşhur 'Ne dedin sen' kavgasını bilmeyen yoktur. Bu an, televizyon dünyasının en çok konuşulan magazin olaylarından biri olarak tarihe geçti.",
      imageUrl: "https://images.unsplash.com/photo-1586523996503-4c919d77fba1?auto=format&fit=crop&q=80&w=1200", 
    },
    {
      id: "step-2",
      title: "Yıllar Sonra Gelen Yankı",
      content: "Olayın üzerinden yıllar geçmesine rağmen, tokatın sesi hala magazin gündemini meşgul edebiliyor. Sevda Demirel, uzun bir sessizliğin ardından bu skandal olay hakkında şaşırtan, yepyeni bir itirafta bulundu.",
      imageUrl: "https://images.unsplash.com/photo-1516244458316-cbad2df536ba?auto=format&fit=crop&q=80&w=1200",
    },
    {
      id: "step-3",
      title: "Bir Kariyerin Kırılma Noktası",
      content: "Verdiği röportajda o gün yaşananların hayatında büyük bir travma yarattığını belirten Demirel, tokat olayının bütün kariyerine mal olduğunu ve o andan sonra hiçbir şeyin eskisi gibi olmadığını anlattı.",
      imageUrl: "https://images.unsplash.com/photo-1522068940889-ffac7c45b597?auto=format&fit=crop&q=80&w=1200", 
    },
    {
      id: "step-4",
      title: "\"Genç Kızlığımı Mahvettim\"",
      content: "\"O anki sinirimle yaptığım şey genç kızlığımı mahvetti,\" diyen ünlü isim, yaşadığı pişmanlığı ve olayın psikolojik yükünü yıllarca omuzlarında taşıdığını, bugün olsa asla aynı tepkiyi vermeyeceğini samimiyetle dile getirdi.",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1200",
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-zinc-900 font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Editorial Navigation */}
      <nav className="w-full border-b border-zinc-200/60 bg-[#FDFCF8]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button className="p-2 -ml-2 text-zinc-600 hover:text-black transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          
          <h1 className="font-serif text-2xl lg:text-3xl font-bold tracking-tight">KİRLİ / MECMUA</h1>
          
          <div className="flex items-center gap-4">
            <button className="hidden md:flex p-2 text-zinc-600 hover:text-black transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="px-4 py-2 bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors rounded-full">
              Abone Ol
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Article Header (Hero) */}
        <header className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
          <div className="inline-block px-3 py-1 mb-8 border border-zinc-300 rounded-full text-xs font-semibold tracking-widest uppercase text-zinc-500">
            ÖZEL HABER / MAGAZİN
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 text-zinc-900 balance-text">
            Yıllar Sonra Gelen Tokat İtirafı: "Genç Kızlığımı Mahvettim"
          </h2>
          <p className="text-xl md:text-2xl text-zinc-600 font-serif italic max-w-2xl mx-auto leading-relaxed mb-10">
            Türk televizyon tarihine geçen o meşhur diyalog ve sonrasındaki olay, yıllar sonra Sevda Demirel'in çarpıcı açıklamalarıyla yeniden gündemde.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-zinc-500">
            <span>22 Ekim 2023</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300" />
            <span>Okuma Süresi: 4 dk</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300" />
            <button className="flex items-center gap-1.5 text-zinc-900 hover:opacity-70 transition-opacity">
              <Share2 className="w-4 h-4" /> Paylaş
            </button>
          </div>
        </header>

        {/* Lead Paragraph */}
        <section className="max-w-2xl mx-auto px-6 pb-20">
          <p className="text-lg md:text-xl leading-relaxed text-zinc-800 first-letter:float-left first-letter:text-7xl first-letter:pr-4 first-letter:font-serif first-letter:font-bold first-letter:mt-2">
            Hafızalara kazınan o geceyi hepimiz biraz suçluluk duygusuyla, biraz da popüler kültürün büyüsüne kapılarak izlemiştik. Televizyonun altın çağlarında, reytinglerin kılıçtan keskin olduğu dönemlerde patlak veren o kavga, sadece o anın değil, magazin tarihinin kırılma noktalarından biri oldu. Şimdi, o anın üzerinden yıllar geçtikten sonra Sevda Demirel sessizliğini bozuyor.
          </p>
        </section>

        {/* Scrollytelling Section */}
        <ScrollyTelling steps={steps} />

        {/* Outro */}
        <section className="max-w-2xl mx-auto px-6 py-24">
          <h3 className="font-serif text-3xl font-bold mb-6">Peki Şimdi Ne Olacak?</h3>
          <p className="text-lg leading-relaxed text-zinc-800 mb-8">
            Bu itirafın ardından Hande Ataizi cephesinden henüz bir yanıt gelmedi. Ancak Demirel'in bu özür ve pişmanlık dolu açıklaması, yıllardır süregelen düşmanlığın boyut değiştirip değiştirmediği konusunda ipuçları taşıyor. Belki de zaman, gerçekten de en onulmaz denilen yaraları iyileştiriyor ve "Ne dedin sen?" diye başlayan cümlenin sonu, umulmadık bir anlayışa bağlanabiliyor.
          </p>
          
          <div className="w-full h-px bg-zinc-200 my-12" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-200 overflow-hidden flex items-center justify-center">
                <span className="font-serif font-bold text-zinc-500">EK</span>
              </div>
              <div>
                <div className="font-bold text-zinc-900 text-sm">Editör: Ece Kılıç</div>
                <div className="text-sm text-zinc-500">Magazin Şefi</div>
              </div>
            </div>
            <button className="px-5 py-2.5 bg-transparent border border-zinc-300 text-zinc-900 text-sm font-medium hover:bg-zinc-50 transition-colors rounded-full">
              Tüm Yazıları
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-zinc-900 text-zinc-400 py-16 text-center border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
           <h2 className="font-serif text-2xl font-bold tracking-tight text-white">KİRLİ / MECMUA</h2>
           <p className="text-sm">© {new Date().getFullYear()} Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
}
