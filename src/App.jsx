import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Flower2, Heart, Sparkles, Star, WandSparkles } from 'lucide-react'

const cards = [
  {
    number: '01',
    tag: 'A SKILL TO CALL YOUR OWN',
    title: 'Make something. Learn something.',
    teaser: 'A little challenge for the curious mind.',
    backTitle: 'Turn curiosity into a real skill.',
    body: 'Pick one useful skill and give it a proper chance: digital marketing, graphic design, video editing, web design, coding, photography or data analysis. Start with a beginner course. Practise every week. Make three small projects. Keep the best ones. Before long, you will have more than a certificate — you will have proof of what you can do.',
    note: 'Small steps. Real work. Your own portfolio.',
    tint: 'bg-[#e8eee5]',
    icon: '✳',
  },
  {
    number: '02',
    tag: 'A NOTE ON COURAGE',
    title: 'You are allowed to be new at things.',
    teaser: 'No one starts out brilliant at everything.',
    backTitle: 'Let the first attempt be a first attempt.',
    body: 'Try before you feel completely ready. Get it wrong. Ask questions. Find out what happened, adjust and try again. Do not let the fear of looking inexperienced keep you from discovering what you could become good at.',
    note: 'Confidence often follows the beginning.',
    tint: 'bg-[#f4e5df]',
    icon: '↗',
  },
  {
    number: '03',
    tag: 'KEEP YOUR MIND YOURS',
    title: 'Be kind. Keep your judgement.',
    teaser: 'The two have always belonged together.',
    backTitle: 'Stay thoughtful, not easily swayed.',
    body: 'Spend time with people who challenge your thinking respectfully. Ask why. Check the facts. Listen properly and change your mind when you learn something better. But never agree just to be liked. Kindness does not require you to become a people-pleaser.',
    note: 'A warm heart and a clear mind.',
    tint: 'bg-[#eee9d9]',
    icon: '✧',
  },
]

function FlowerGirl() {
  return (
    <svg viewBox="0 0 420 490" className="h-full w-full" role="img" aria-label="A cheerful illustrated girl holding a flower">
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8b08c"/><stop offset="1" stopColor="#bd795e"/></linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#34423e"/><stop offset="1" stopColor="#1e2927"/></linearGradient>
        <linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d7a98d"/><stop offset="1" stopColor="#a76f68"/></linearGradient>
      </defs>
      <ellipse cx="210" cy="465" rx="128" ry="15" fill="#35423a" opacity=".12"/>
      <path d="M83 465c10-96 51-146 127-146s118 50 130 146Z" fill="url(#cloth)"/>
      <path d="M139 465c13-70 33-111 71-111s66 42 78 111" fill="none" stroke="#f6e5d7" strokeWidth="3" opacity=".55"/>
      <path d="M111 190c-4-92 39-148 105-148 76 0 111 57 99 151l-13 123c-7 51-43 86-88 86-51 0-88-40-93-94Z" fill="url(#hair)"/>
      <path d="M145 160c4-65 31-99 75-99 53 0 81 39 75 101l-7 94c-4 53-31 86-70 86-42 0-68-36-72-86Z" fill="url(#skin)"/>
      <path d="M134 164c-1-91 39-139 100-139 64 0 101 48 91 134-24-12-41-36-48-66-27 31-76 49-143 50Z" fill="url(#hair)"/>
      <path d="M139 169c-19 20-16 58-1 75l12 10-3-68Zm165-5c19 17 17 53 2 74l-12 12 5-65Z" fill="#26332f"/>
      <path d="M174 197c9-7 19-7 28 0m47 0c9-7 19-7 28 0" stroke="#553a32" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M181 214c6 6 14 6 20 0m54 0c6 6 14 6 20 0" stroke="#2c302d" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M226 219c-2 15-6 26-1 29 4 3 9 3 13 0" stroke="#9c6551" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx="167" cy="230" rx="13" ry="7" fill="#d98778" opacity=".28"/><ellipse cx="288" cy="230" rx="13" ry="7" fill="#d98778" opacity=".28"/>
      <path d="M206 267c13 13 30 13 44 0" stroke="#9d514e" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M206 268c10 7 26 8 43-1" stroke="#fff4e8" strokeWidth="2" fill="none"/>
      <path d="M166 321c13 25 36 39 64 39 29 0 52-15 66-41" stroke="#eac6a9" strokeWidth="5" fill="none"/>
      <path d="M276 384c-19-19-33-39-38-59-3-12 5-18 13-9l20 23c-1-19 3-29 10-28 8 1 8 19 11 31 9-12 16-18 22-12 5 6-6 22-12 32l23 31-30 22Z" fill="url(#skin)"/>
      <path d="M303 373c10-40 17-66 24-90" stroke="#688d70" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M326 303c-25-4-32-18-27-29 16-1 26 8 27 29Zm3-17c0-23 11-35 24-33 5 15-5 27-24 33Z" fill="#8ba985"/>
      <g transform="translate(348 270)"><path d="M0 0c-26-16-17-36 0-31 4-22 25-22 29-3 20-6 31 14 12 27 13 18-5 33-20 19-16 14-35-2-21-12Z" fill="#e99b91"/><circle cx="15" cy="0" r="9" fill="#e9bf72"/><circle cx="12" cy="-3" r="2" fill="#9c6551"/><circle cx="19" cy="2" r="2" fill="#9c6551"/></g>
      <path d="M127 166c-18 55-6 108 17 134-35-11-54-49-48-91 4-34 14-61 31-82Z" fill="#26332f"/>
      <path d="M295 112c29 25 41 65 32 109-4 22-11 42-22 56 18-50 4-109-10-165Z" fill="#26332f"/>
      <path d="M165 85c-12 14-17 34-16 55m133-65c17 14 26 35 28 59" stroke="#718075" strokeWidth="3" opacity=".45" fill="none" strokeLinecap="round"/>
    </svg>
  )
}


function PandaWave() {
  return <svg viewBox="0 0 260 250" className="h-full w-full" role="img" aria-label="A cheerful panda waving hello">
    <ellipse cx="130" cy="231" rx="76" ry="10" fill="#26352f" opacity=".1"/>
    <ellipse cx="130" cy="166" rx="76" ry="66" fill="#fffdf8" stroke="#26352f" strokeWidth="5"/>
    <path d="M78 125c-23-21-21-53-3-62 21-10 42 17 37 42m70 20c23-21 21-53 3-62-21-10-42 17-37 42" fill="#26352f" stroke="#26352f" strokeWidth="5" strokeLinejoin="round"/>
    <ellipse cx="130" cy="105" rx="78" ry="69" fill="#fffdf8" stroke="#26352f" strokeWidth="5"/>
    <ellipse cx="94" cy="102" rx="20" ry="27" fill="#26352f" transform="rotate(25 94 102)"/>
    <ellipse cx="166" cy="102" rx="20" ry="27" fill="#26352f" transform="rotate(-25 166 102)"/>
    <circle cx="99" cy="103" r="5" fill="#fffdf8"/><circle cx="161" cy="103" r="5" fill="#fffdf8"/>
    <ellipse cx="130" cy="126" rx="11" ry="8" fill="#26352f"/>
    <path d="M130 134c-2 12-14 16-22 8m22-8c2 12 14 16 22 8" fill="none" stroke="#26352f" strokeWidth="4" strokeLinecap="round"/>
    <ellipse cx="77" cy="132" rx="12" ry="7" fill="#e9a89a" opacity=".65"/><ellipse cx="183" cy="132" rx="12" ry="7" fill="#e9a89a" opacity=".65"/>
    <path d="M86 174c-10 10-14 26-8 42m96-42c10 10 14 26 8 42" fill="none" stroke="#26352f" strokeWidth="5" strokeLinecap="round"/>
    <path d="M97 185c20 12 46 12 66 0" fill="none" stroke="#d98778" strokeWidth="4" strokeLinecap="round"/>
    <motion.g style={{ transformOrigin: '183px 176px' }} animate={{ rotate: [0, 22, -8, 22, 0] }} transition={{ duration: 1.15, repeat: Infinity, repeatDelay: .35, ease: 'easeInOut' }}>
      <path d="M183 176c19-8 29-25 29-43" fill="none" stroke="#26352f" strokeWidth="17" strokeLinecap="round"/>
      <circle cx="213" cy="128" r="13" fill="#26352f"/>
      <path d="M207 118l-5-10m14 9 5-11m-1 21 12-3" fill="none" stroke="#26352f" strokeWidth="5" strokeLinecap="round"/>
    </motion.g>
    <path d="M70 56l-5-12m-7 23-12-4m161-7 5-12m7 23 12-4" stroke="#c89b58" strokeWidth="3" strokeLinecap="round"/>
    <path d="M45 130l-8-5m177 5 8-5" stroke="#d98778" strokeWidth="3" strokeLinecap="round"/>
  </svg>
}

function FirstVisitWelcome({ onClose }) {
  return <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17231e]/55 px-4 py-6 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.section role="dialog" aria-modal="true" aria-labelledby="welcome-title" onClick={event => event.stopPropagation()} initial={{ opacity: 0, y: 24, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .96 }} transition={{ type: 'spring', stiffness: 240, damping: 22 }} className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#e6d9c9] bg-[#fffdf8] px-7 pb-8 pt-7 text-center shadow-2xl sm:px-10">
      <button onClick={onClose} aria-label="Close welcome message" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f2eee5] text-ink/55 transition hover:bg-[#e8eee5] hover:text-ink"><span aria-hidden="true">×</span></button>
      <div className="mx-auto h-44 w-52"><PandaWave /></div>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-[.2em] text-rose">A tiny welcome committee</p>
      <h2 id="welcome-title" className="mt-3 font-display text-3xl leading-tight tracking-[-.03em] text-ink">Hi, Accountant <span className="italic text-rose">(Emma)!</span></h2>
      <p className="mt-3 text-sm leading-7 text-ink/65">Welcome to this little space, created just for you. Not because you are special or anything… <span className="font-semibold text-ink">because you are amazing.</span></p>
      <p className="mt-2 font-display text-base italic text-sage">The panda insisted on saying hello first.</p>
      <button onClick={onClose} className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ink/10 transition hover:-translate-y-0.5 hover:bg-[#35483e]">Okay, let’s go <ArrowRight size={16}/></button>
    </motion.section>
  </motion.div>
}

function Nav({ page, setPage }) {
  const links = [{ id: 'home', label: 'Hello' }, { id: 'cards', label: 'Nudges' }, { id: 'gifts', label: 'Gifts' }, { id: 'letter', label: 'Note' }]
  return <header className="relative z-20 flex items-center justify-between border-b border-[#35423a]/10 px-5 py-5 sm:px-10 lg:px-16">
    <button onClick={() => setPage('home')} className="flex items-center gap-2 font-display text-xl italic text-ink"><Flower2 size={19} className="text-rose" /> just because<span className="text-rose">.</span></button>
    <nav className="flex items-center gap-1 sm:gap-3">{links.map(link => <button key={link.id} onClick={() => setPage(link.id)} className={`rounded-full px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${page === link.id ? 'bg-ink text-white' : 'text-ink/65 hover:bg-[#eae5dc] hover:text-ink'}`}>{link.label}</button>)}</nav>
  </header>
}

function Home({ onContinue }) {
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative isolate overflow-hidden px-5 pb-12 pt-7 sm:px-8 lg:px-12">
    <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-[#e8d9c9]/55 blur-3xl" />
    <div className="mx-auto grid w-full max-w-6xl items-center gap-3 lg:min-h-[calc(100svh-105px)] lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,.88fr)] lg:gap-8">
      <div className="relative z-20 order-2 min-w-0 pb-5 pt-2 lg:order-1 lg:py-10">
        <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d9c9b7] bg-white/70 px-3 py-2 text-[9px] font-medium uppercase tracking-[.16em] text-[#8c6a55] sm:text-[10px]"><Sparkles size={13} className="shrink-0" /> A small, unexpected New Year surprise</div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[.2em] text-sage">The 2027 edition · made with a smile</p>
        <h1 className="max-w-[10ch] font-display text-[clamp(3.25rem,6.3vw,6.3rem)] leading-[.96] tracking-[-.055em] text-ink">I made you a <span className="italic text-rose">website.</span></h1>
        <div className="mt-6 border-l-2 border-rose/50 pl-4">
          <p className="font-display text-xl leading-snug text-ink sm:text-2xl">For Accountant</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[.16em] text-sage">Emma Wangare</p>
        </div>
        <p className="mt-5 max-w-md text-sm leading-7 text-ink/65 sm:text-base">Because why not? A little encouragement, a few surprises, and some things I hope make you smile as the year unfolds.</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button onClick={onContinue} className="group inline-flex items-center gap-4 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-ink/10 transition hover:-translate-y-1 hover:bg-[#35483e]">Come on in <ArrowRight size={17} className="transition group-hover:translate-x-1" /></button>
          <span className="text-xs text-ink/40">No quiz. Definitely no homework.</span>
        </div>
      </div>
      <div className="relative order-1 mx-auto flex h-[275px] w-full max-w-[340px] items-end justify-center sm:h-[340px] sm:max-w-[400px] lg:order-2 lg:h-[540px] lg:max-w-[470px]">
        <div className="absolute left-1/2 top-[7%] aspect-square w-[82%] -translate-x-1/2 rounded-full border border-[#c89b58]/35 bg-[#eee5d8]/60" />
        <div className="drift absolute left-1/2 top-[1%] aspect-square w-[92%] -translate-x-1/2 rounded-full border border-dashed border-[#c89b58]/35" />
        <div className="absolute right-[8%] top-[17%] text-2xl text-gold">✳</div>
        <div className="absolute left-[7%] top-[39%] text-xl text-rose">✦</div>
        <div className="floaty relative z-10 h-[96%] w-[84%]"><FlowerGirl /></div>
        <div className="absolute bottom-[7%] right-0 z-10 rotate-2 rounded-2xl border border-[#e6d9c9] bg-white/95 px-4 py-3 shadow-xl shadow-[#5b4935]/10"><p className="font-mono text-[8px] uppercase tracking-[.14em] text-[#9a826b]">A little bloom</p><p className="mt-1 font-display text-base italic text-ink">Just for you.</p></div>
      </div>
    </div>
    <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between border-t border-ink/10 pt-4 text-[9px] font-mono uppercase tracking-[.16em] text-ink/35"><span>01 / A SMALL HELLO</span><span>Made just because · 2027</span></div>
  </motion.main>
}

function FlipCard({ card, index, flipped, onFlip }) {
  return <motion.button initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .1 }} onClick={onFlip} aria-label={`${flipped ? 'Show front of' : 'Reveal'} card ${card.number}`} aria-pressed={flipped} className="group h-[430px] w-full [perspective:1200px] sm:h-[440px]">
    <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: .72, ease: [0.2, 0.7, 0.2, 1] }} className="card-preserve relative h-full w-full text-left">
      <div className={`card-face absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.6rem] border border-ink/10 p-6 shadow-[0_18px_50px_-30px_rgba(38,53,47,.35)] sm:p-7 ${card.tint}`}>
        <div className="flex items-center justify-between"><span className="font-mono text-[9px] tracking-[.16em] text-ink/50">{card.number} / {card.tag}</span><span className="text-2xl text-rose">{card.icon}</span></div>
        <div><div className="mb-6 flex h-28 items-center justify-center text-6xl text-ink/70">{index === 0 ? '✳' : index === 1 ? '↗' : '✧'}</div><h3 className="max-w-[270px] font-display text-3xl leading-[1.08] tracking-[-.03em] text-ink">{card.title}</h3><p className="mt-3 text-sm leading-6 text-ink/60">{card.teaser}</p></div>
        <div className="flex items-center justify-between border-t border-ink/10 pt-4"><span className="font-mono text-[9px] uppercase tracking-[.16em] text-ink/50">Tap to turn over</span><span className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition group-hover:bg-ink group-hover:text-white"><ArrowUpRight size={16}/></span></div>
      </div>
      <div className="card-face card-back absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.6rem] border border-[#d6c8b7] bg-[#fffdf8] p-6 shadow-[0_18px_50px_-30px_rgba(38,53,47,.35)] sm:p-7">
        <div className="font-mono text-[9px] tracking-[.16em] text-rose">{card.number} / A THOUGHT TO KEEP</div>
        <div><h3 className="font-display text-[1.75rem] leading-tight tracking-[-.03em] text-ink">{card.backTitle}</h3><p className="mt-4 text-[13px] leading-[1.85] text-ink/70">{card.body}</p></div>
        <p className="border-t border-ink/10 pt-4 font-display text-sm italic text-sage">{card.note}</p>
      </div>
    </motion.div>
  </motion.button>
}

function Cards({ onBack, onOpenNote }) {
  const [flipped, setFlipped] = useState([])
  const toggle = (i) => setFlipped(current => current.includes(i) ? current.filter(x => x !== i) : [...current, i])
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="px-5 pb-20 pt-10 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-6xl">
      <button onClick={onBack} className="mb-10 inline-flex items-center gap-2 text-xs text-ink/50 transition hover:text-rose"><ArrowLeft size={14}/> Back to the hello</button>
      <div className="mb-10 grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-rose">A few things worth carrying</p><h2 className="mt-4 font-display text-5xl leading-[.98] tracking-[-.05em] text-ink sm:text-6xl">Three little nudges.<br/><span className="italic text-sage">Your kind of year.</span></h2></div><p className="max-w-sm text-sm leading-7 text-ink/60">Turn each card over. No hidden tests, no life rules — just a few ideas that might make the year more interesting.</p></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{cards.map((card, i) => <FlipCard key={card.number} card={card} index={i} flipped={flipped.includes(i)} onFlip={() => toggle(i)} />)}</div>
      <div className="mt-10 flex items-center justify-center gap-2 text-center font-display text-base italic text-ink/50"><Star size={14} className="text-gold"/> Take what speaks to you. Leave what doesn't. <Star size={14} className="text-gold"/></div>
      <div className="mt-10 flex justify-end"><button onClick={onOpenNote} className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-1">A few gifts are waiting <ArrowRight size={16}/></button></div>
    </div>
  </motion.main>
}



const gifts = [
  {
    id: 'possibility',
    eyebrow: 'GIFT 01 · FOR YOUR CURIOUS SIDE',
    title: 'A pocketful of possibility',
    symbol: '✳',
    quote: 'I dwell in Possibility —',
    poet: 'Emily Dickinson',
    message: 'A reminder that your world can be bigger than the options you can see today. Keep learning, keep asking questions and give yourself permission to explore paths you have not considered yet.',
    keepsake: 'One new thing to try this year: choose a skill, make a tiny project and surprise yourself.'
  },
  {
    id: 'hope',
    eyebrow: 'GIFT 02 · FOR THE DAYS YOU DOUBT',
    title: 'A little extra hope',
    symbol: '☼',
    quote: '“Hope” is the thing with feathers —',
    poet: 'Emily Dickinson',
    message: 'Some days will feel easy; others may test your patience. You do not need to have the whole journey figured out. Just take the next honest step, then the next.',
    keepsake: 'Keep a small record of things you have learned, tried and overcome. It is lovely evidence of your own progress.'
  },
  {
    id: 'courage',
    eyebrow: 'GIFT 03 · FOR YOUR BRAVE SIDE',
    title: 'A reminder to keep going',
    symbol: '↗',
    quote: 'To strive, to seek, to find, and not to yield.',
    poet: 'Alfred, Lord Tennyson · Ulysses',
    message: 'Be brave enough to begin again when plans change. Be wise enough to change direction when you need to. Persistence is not refusing to learn; it is continuing with purpose.',
    keepsake: 'You are allowed to grow into a different version of the dream. That is not failure. That is life.'
  }
]

function GiftBox({ gift, index, opened, onOpen }) {
  return <motion.article initial={{ opacity:  0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .12 }} className="relative">
    <button type="button" onClick={onOpen} aria-expanded={opened} aria-label={opened ? `Close ${gift.title}` : `Open gift: ${gift.title}`} className="group relative flex min-h-[270px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.6rem] border border-[#e2d5c5] bg-[#fffdf8] px-6 py-8 text-center shadow-[0_18px_50px_-32px_rgba(38,53,47,.35)] transition hover:-translate-y-1">
      <span className="absolute left-5 top-5 font-mono text-[9px] tracking-[.15em] text-ink/40">{gift.eyebrow}</span>
      <AnimatePresence mode="wait">
        {!opened ? <motion.div key="closed" initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .72, opacity: 0, y: 20 }} className="flex flex-col items-center">
          <div className="gift-bounce relative mt-5 h-28 w-32">
            <div className="absolute bottom-0 left-2 h-[76px] w-28 rounded-b-xl border border-[#a76f68] bg-[#d98778] shadow-lg"/>
            <div className="absolute bottom-0 left-[53px] z-10 h-[76px] w-6 bg-[#f2d9a8]"/>
            <div className="absolute bottom-[66px] left-0 z-20 h-5 w-32 -rotate-2 rounded-md border border-[#a76f68] bg-[#e6a092]"/>
            <div className="absolute bottom-[78px] left-[43px] z-30 h-7 w-12 rounded-t-full border-[7px] border-[#c89b58] border-b-0"/>
            <div className="absolute bottom-[78px] left-[77px] z-30 h-7 w-12 -scale-x-100 rounded-t-full border-[7px] border-[#c89b58] border-b-0"/>
          </div>
          <h3 className="mt-7 font-display text-2xl italic text-ink">{gift.title}</h3>
          <span className="mt-3 font-mono text-[9px] uppercase tracking-[.17em] text-rose">Tap to unwrap</span>
        </motion.div> : <motion.div key="open" initial={{ opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="relative z-10 flex flex-col items-center">
          <div className="gift-open-scene relative mb-2 h-24 w-36">
            <div className="absolute bottom-0 left-3 h-14 w-30 rounded-b-lg border border-[#a76f68] bg-[#d98778]"/>
            <div className="absolute bottom-0 left-[58px] h-14 w-5 bg-[#f2d9a8]"/>
            <div className="gift-lid absolute bottom-[48px] left-1 h-5 w-32 -rotate-12 rounded-md border border-[#a76f68] bg-[#e6a092]"/>
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-3xl text-gold">{gift.symbol}</span>
          </div>
          <h3 className="mt-1 font-display text-2xl italic text-ink">{gift.title}</h3>
          <span className="mt-3 font-mono text-[9px] uppercase tracking-[.17em] text-sage">A little something for you</span>
          <p className="mt-4 text-xs text-ink/45">Tap to close the gift</p>
        </motion.div> }
      </AnimatePresence>
      {opened && <div className="gift-confetti pointer-events-none absolute inset-0" aria-hidden="true">{Array.from({length: 24}, (_, i) => <i key={i} style={{left: `${(i * 37) % 90 + 5}%`, animationDelay: `${i * 8}ms`}} />)}</div>}
    </button>
    <AnimatePresence>
      {opened && <motion.div initial={{ opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -8 }} className="overflow-hidden">
        <div className="mt-3 rounded-2xl border border-[#e2d5c5] bg-[#f2eee5] p-6">
          <p className="font-display text-xl italic leading-snug text-rose">{gift.quote}</p>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[.16em] text-ink/40">{gift.poet}</p>
          <p className="mt-5 text-sm leading-7 text-ink/70">{gift.message}</p>
          <p className="mt-4 border-t border-ink/10 pt-4 text-xs leading-6 text-sage">{gift.keepsake}</p>
        </div>
      </motion.div>}
    </AnimatePresence>
  </motion.article>
}

function Gifts({ onBack, onOpenNote }) {
  const [opened, setOpened] = useState([])
  const toggle = id => setOpened(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="px-5 pb-20 pt-10 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-6xl">
      <button onClick={onBack} className="mb-10 inline-flex items-center gap-2 text-xs text-ink/50 transition hover:text-rose"><ArrowLeft size={14}/> Back to the nudges</button>
      <div className="mb-11 max-w-2xl"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-rose">A few things, wrapped up</p><h2 className="mt-4 font-display text-5xl leading-[.98] tracking-[-.05em] text-ink sm:text-6xl">Little gifts.<br/><span className="italic text-sage">No occasion required.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-ink/60">There is nothing expensive or mysterious inside. Just a few words worth keeping. Open whichever catches your eye first.</p></div>
      <div className="grid items-start gap-5 lg:grid-cols-3">{gifts.map((gift, index) => <GiftBox key={gift.id} gift={gift} index={index} opened={opened.includes(gift.id)} onOpen={() => toggle(gift.id)} />)}</div>
      <div className="mt-12 flex justify-end"><button onClick={onOpenNote} className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-1">One last note <ArrowRight size={16}/></button></div>
    </div>
  </motion.main>
}

const letterParagraphs = [
  'I think the story of this nickname deserves a place here. I remember you telling me that you wanted to become an accountant. Somehow, “Accountant” became the name I started calling you — and, rather amusingly, it caught on beyond that first conversation. It stayed because it always takes me back to that little glimpse of a goal you had for yourself.',
  'So, Accountant, I genuinely hope you get there. I hope you keep working towards the things you once pictured for yourself, and that one day you get to look back and feel proud of how far you have come. The path may change as you learn more about yourself and the world, and that is perfectly alright. Whatever you decide to pursue, I am rooting for you. I hope you give your goals a real chance and do not quietly talk yourself out of them.',
  'While you are building that future, I hope you also choose a practical skill and learn it properly. Digital marketing, graphic design, video editing, web design, coding, photography or data analysis are all worth exploring. Pick one that genuinely interests you, find a good beginner course, practise consistently and make real things with what you learn. Design a poster. Build a simple website. Edit a short video. Create a small campaign. Keep your best work and let it grow into a portfolio. You do not have to master everything; start with one skill and give it time.',
  'And please do not be afraid of getting things wrong. Try, make mistakes, ask questions, learn what did not work and try again. You are allowed to be a beginner. You do not need to have everything figured out before taking the first step. Some of the things you will be proudest of may begin with an attempt that did not go quite to plan.',
  'Keep your mind active, too. Welcome people who challenge your thinking respectfully. Ask why, listen to different perspectives, check the facts and be willing to change your mind when you learn something better. At the same time, keep your own judgement. Be kind, but do not feel obliged to agree with everyone or make everybody happy. You can have a good heart and still have firm convictions.',
  'And here is something I hope you carry with you: do not assume that everyone you meet has good intentions, but do not go through life believing everyone is against you either. Be observant. Let people earn your trust through consistent actions, not just sweet words. Notice whether their actions match what they say. You do not owe anyone instant access to your time, private information, money, body or decisions. If something feels off, pause, create some distance and speak to someone you trust. You are allowed to say no without writing an essay to justify it.',
  'When it comes to important decisions, especially those involving relationships, pressure or your wellbeing, give yourself time. You do not have to decide because someone is impatient, persuasive or making you feel guilty. Ask questions. Check information independently. Think about the possible consequences, and remember that a person who respects you will also respect your boundaries. Take your health seriously too: never let anyone pressure you into physical intimacy or make you feel awkward for wanting honest conversations about consent, protection and sexual health. Your wellbeing is not something to gamble with, and seeking reliable health advice is a sign of good judgement, not embarrassment.',
  'Most of all, remember to enjoy being alive while you are busy building a life. Laugh often. Try something simply because it looks interesting. Find a new favourite song, make something with your hands, visit somewhere different, spend time with good people and take care of yourself. Not every worthwhile moment needs to become an achievement.',
  'I hope this year brings you the courage to begin, the discipline to keep going, the wisdom to choose well and the happiness to enjoy the journey. May the goals that matter to you move a little closer, one honest effort at a time.'
]

function ReadingText() {
  const [activeWord, setActiveWord] = useState(0)
  const [playing, setPlaying] = useState(true)
  const wordRefs = useRef([])
  const wordsByParagraph = letterParagraphs.map(paragraph => paragraph.split(/(\s+)/))
  const totalWords = wordsByParagraph.reduce((total, parts) => total + parts.filter(part => part.trim()).length, 0)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setActiveWord(current => {
        if (current >= totalWords - 1) {
          setPlaying(false)
          return current
        }
        return current + 1
      })
    }, 420)
    return () => window.clearInterval(timer)
  }, [playing, totalWords])

  useEffect(() => {
    const node = wordRefs.current[activeWord]
    if (!playing || !node) return
    const rect = node.getBoundingClientRect()
    if (rect.bottom > window.innerHeight - 145 || rect.top < 115) {
      node.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [activeWord, playing])

  let wordIndex = 0
  return <div>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/10 bg-[#f7f3eb] px-4 py-3">
      <div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-rose">A little like song lyrics</p><p className="mt-1 text-xs text-ink/55">The words follow along. You can pause or replay them.</p></div>
      <div className="flex gap-2">
        <button onClick={() => { if (activeWord >= totalWords - 1) setActiveWord(0); setPlaying(value => !value) }} className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white">{playing ? 'Pause' : activeWord >= totalWords - 1 ? 'Play again' : 'Resume'}</button>
        <button onClick={() => { setActiveWord(0); setPlaying(true) }} className="rounded-full border border-ink/20 px-4 py-2 text-xs text-ink">Restart</button>
      </div>
    </div>
    <div className="space-y-6 font-display text-[16px] leading-[1.95] text-ink/80 sm:text-[18px]">
      {wordsByParagraph.map((parts, paragraphIndex) => <p key={paragraphIndex}>{parts.map((part, partIndex) => {
        if (!part.trim()) return part
        const index = wordIndex++
        const isActive = index === activeWord
        const isPast = index < activeWord
        return <span key={partIndex} ref={node => { wordRefs.current[index] = node }} className={`rounded-[3px] transition-colors duration-150 ${isActive ? 'bg-[#f1d48b] text-[#26352f] shadow-[0_0_0_2px_#f1d48b]' : isPast ? 'text-ink/85' : 'text-ink/55'}`}>{part}</span>
      })}</p>)}
    </div>
  </div>
}

function Letter({ onBack }) {
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="px-5 pb-20 pt-10 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-5xl">
      <button onClick={onBack} className="mb-10 inline-flex items-center gap-2 text-xs text-ink/50 transition hover:text-rose"><ArrowLeft size={14}/> Back to the gifts</button>
      <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
        <aside className="lg:sticky lg:top-10 lg:self-start"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-rose">A note, just because</p><div className="mt-5 font-display text-[8rem] leading-[.8] text-gold">“</div><h2 className="mt-4 font-display text-5xl leading-[.98] tracking-[-.05em] text-ink">For the year ahead, Accountant.</h2><p className="mt-5 text-xs leading-6 text-ink/45">A few hopes, a little encouragement, and a reminder that someone is cheering you on.</p></aside>
        <article className="relative rounded-[1.7rem] border border-[#e6ddd0] bg-[#fffdf8] px-7 py-9 shadow-[0_25px_70px_-45px_rgba(38,53,47,.3)] sm:px-12 sm:py-14">
          <div className="mb-9 flex items-center justify-between border-b border-ink/10 pb-5"><span className="font-mono text-[9px] tracking-[.18em] text-rose">A NOTE FOR ACCOUNTANT</span><Flower2 size={19} className="text-sage"/></div>
          <ReadingText/>
          <div className="mt-10 border-t border-ink/10 pt-7"><p className="font-display text-2xl italic text-rose">Happy New Year, Accountant.</p><p className="mt-3 font-display text-lg italic text-ink/75">I am rooting for you. Go give those dreams a chance.</p><p className="mt-2 text-xs text-ink/45">May 2027 be a year you remember with a smile.</p></div>
        </article>
      </div>
      <div className="mt-12 flex flex-col items-center text-center"><div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#e8eee5] text-sage"><Heart size={21}/></div><p className="font-display text-3xl italic text-ink">And that is the whole explanation.</p><p className="mt-2 font-mono text-[9px] uppercase tracking-[.18em] text-ink/35">Because why not.</p></div>
    </div>
  </motion.main>
}

export default function App() {
  const [page, setPage] = useState('home')
  const [welcomeOpen, setWelcomeOpen] = useState(false)
  useEffect(() => {
    const key = 'accountant-welcome-seen-v1'
    try {
      if (!window.localStorage.getItem(key)) {
        window.localStorage.setItem(key, 'yes')
        setWelcomeOpen(true)
      }
    } catch { setWelcomeOpen(true) }
  }, [])
  const go = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="min-h-screen overflow-hidden bg-paper text-ink">
    <div className="grain pointer-events-none fixed inset-0 z-30 opacity-[.18]" />
    <div aria-hidden="true" className="pointer-events-none fixed bottom-2 right-3 z-40 rounded bg-paper/65 px-2 py-1 font-mono text-[8px] uppercase tracking-[.12em] text-ink/25">Emma Wangare · made just for you</div>
    <Nav page={page} setPage={go}/>
    <AnimatePresence>{welcomeOpen && <FirstVisitWelcome onClose={() => setWelcomeOpen(false)}/>}</AnimatePresence>
    <AnimatePresence mode="wait">
      {page === 'home' && <Home key="home" onContinue={() => go('cards')}/>}
      {page === 'cards' && <Cards key="cards" onBack={() => go('home')} onOpenNote={() => go('gifts')}/>}
      {page === 'gifts' && <Gifts key="gifts" onBack={() => go('cards')} onOpenNote={() => go('letter')}/>}
      {page === 'letter' && <Letter key="letter" onBack={() => go('cards')}/>}
    </AnimatePresence>
    <footer className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-ink/10 px-6 py-6 text-[9px] font-mono uppercase tracking-[.16em] text-ink/35 sm:flex-row sm:px-10 lg:px-16"><span>Made for one person. Not a big production.</span><span className="flex items-center gap-2">A little corner of the internet <Heart size={11} className="text-rose"/></span></footer>
  </div>
}