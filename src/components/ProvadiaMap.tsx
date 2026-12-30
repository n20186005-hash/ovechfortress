import { getTranslations } from 'next-intl/server';
import { Link, type Locale } from '@/i18n/routing';
import { copy, lang, routes } from '@/data/provadia-map';
import Footer from './Footer';
import LanguageToggle from './LanguageToggle';

const sources = [
  ['https://visit.varna.bg/bg/krepost_ovech_provadiya.html', 'Ovech hours', 'Работно време на Овеч', '要塞开放时间'],
  ['https://muzei-provadia.com/', 'Museum', 'Музей', '历史博物馆'],
  ['https://muzei-provadia.com/istoricheski-obekti/istoricheski-obekt-ravnenski-manastir.html', 'Ravna', 'Равна', '拉夫纳遗址'],
  ['https://provadia-solnitsata.com/en/visit', 'Salt site tours', 'Посещения на Солницата', '盐业遗址导览'],
  ['https://razpisanie.bdz.bg/', 'BDZ rail', 'БДЖ', '保铁时刻'],
  ['https://autogaravn.com/', 'Varna buses', 'Автогара Варна', '瓦尔纳汽车站'],
  ['https://weather.bg/obshtini/', 'Weather warnings', 'Предупреждения за времето', '官方天气预警'],
];
const letters = 'ABCDE';

export default async function ProvadiaMap({ locale }: { locale: Locale }) {
  const t = await getTranslations({locale, namespace: 'explore'});
  const l = lang[locale];
  const c = copy.map(line => line[l]);
  const town = ['Provadia','Провадия','普罗瓦迪亚'][l];
  return <>
    <main className="max-w-4xl mx-auto px-4 pt-6 pb-16 leading-7 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2">
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link href="/">{t('home')}</Link>
        <Link href="/explore">{t('all')}</Link>
        <LanguageToggle />
      </nav>
      <article className="space-y-6">
        <h1 className="font-display text-3xl sm:text-5xl font-bold">{c[0]}</h1>
        <p>{c[3]}</p>
        <figure>
          <figcaption className="mb-3">{c[4]}</figcaption>
          <div role="region" aria-label={c[0]} tabIndex={0} className="overflow-x-auto rounded-2xl focus-visible:outline-2">
            <svg width="840" height="624" viewBox="0 0 840 624" role="img" aria-label={c[0]} className="block max-w-none" fontSize="18" fill="#24392f">
              <title>{c[0]}</title>
              <rect width="840" height="624" fill="#f7f1e3"/>
              <path d="M0 10Q130 110 250 28T494 26L480 0H0Z M840 20Q610 22 582 103T588 235L840 230Z" fill="#dce6ce"/>
              <path d="M585 210Q520 136 592 72T801 10 M564 215Q490 137 568 65T735 0 M525 213Q454 116 541 54T660 0" fill="none" stroke="#aebfa2" strokeWidth="2"/>
              <path d="M45 112V45l-8 17 8-6 8 6-8-17" stroke="#24392f" strokeWidth="2"/>
              <text x="38" y="36">N</text>
              <path d="M131 55 Q209 46 304 123 T440 209" fill="none" stroke="#875809" strokeWidth="4" strokeDasharray="6 8"/>
              {[[131,55,routes[4].stops[2].label[l]],[304,123,town],[440,209,routes[4].stops[0].label[l]],[641,131,routes[1].stops[1].label[l]],[641,47,['Tabiite','Табиите','塔比泰'][l]]].map(([x,y,name])=>
                <g key={name} transform={'translate('+x+' '+y+')'}>
                  <circle r="6" fill="#24392f"/><text x="14" y="6" fontWeight="bold">{name}</text>
                </g>)}
              <path d="M625 111V66M638 111V66M625 72h13M625 85h13M625 98h13" stroke="#875809" strokeWidth="3"/>
              {routes.map((r,i)=><g key={r.color} transform={'translate(0 '+(266+i*76)+')'}>
                <rect x="10" y="-26" width="820" height="68" rx="14" fill="#fffdf8"/>
                <text x="24" y="12" fontWeight="bold" fill={r.color}>{letters[i]} · {r.name[l]}</text>
                <path d="M315 0Q405 -12 505 0T695 0" fill="none" stroke={r.color} strokeWidth="4" strokeDasharray="8 6"/>
                {r.stops.map((s,j)=><g key={j} transform={'translate('+(315+190*j)+' 0)'} textAnchor="middle">
                  <circle r="17" fill={r.color}/><text fill="white" y="6" fontSize="16">{letters[i]}{j+1}</text>
                  <text y="36">{s.label[l]}</text>
                </g>)}
              </g>)}
            </svg>
          </div>
        </figure>
        <p>{c[5]}</p>
        <nav className="flex flex-wrap gap-4">{routes.map((r,i)=><a key={i} href={'#'+letters[i]}>{letters[i]} · {r.name[l]}</a>)}</nav>
        <aside className="rounded-xl p-5 space-y-3" style={{background:'var(--card-bg)'}}>
          <h2 className="text-2xl font-bold">{c[6]}</h2>
          <p>{c[7]}</p><p>{c[8]}</p>
          <div className="flex flex-wrap gap-4">{sources.map(row=><a key={row[0]} href={row[0]}>{row[l+1]}</a>)}</div>
        </aside>
        {routes.map((r,i)=><section key={i} id={letters[i]} className="scroll-mt-8 py-4 space-y-4">
          <h2 className="text-2xl font-bold"><span className="inline-block text-white rounded-lg px-3 py-1" style={{background:r.color}}>{letters[i]}</span> {r.name[l]}</h2>
          <p>{r.note[l]}</p>
          <ol className="space-y-4">{r.stops.map((s,j)=><li key={j} className="border-l-4 pl-4" style={{borderColor:r.color}}>
            <h3 className="font-semibold">{letters[i]}{j+1} · <a href={'/'+locale+'/explore/'+s.slug}>{s.label[l]}</a> · <span className="inline-block">{s.time}</span></h3>
            <p>{s.tip[l]}</p>
          </li>)}</ol>
        </section>)}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">{c[9]}</h2>
          {[10,12,14,16,18].map(k=><div key={k}><h3 className="font-bold">{c[k]}</h3><p>{c[k+1]}</p></div>)}
          <div className="flex flex-wrap gap-4">
            {['varna-by-train','varna-by-bus','half-day','one-day'].map((s,i)=><a key={s} href={'/'+locale+'/explore/'+s}>{[['Train','Bus','Half day','One day'],['Влак','Автобус','Половин ден','Един ден'],['火车','巴士','半日游','一日游']][l][i]}</a>)}
          </div>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
