import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, center = false, beta = false }:
  { eyebrow?: string; title: string; text?: string; center?: boolean; beta?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}{beta && <span className="ml-3 rounded-full border border-accent/40 px-2 py-0.5 text-[10px] tracking-widest">BETA</span>}</p>}
      <h2 className="h-display">{title}</h2>
      {text && <p className="lead mt-5">{text}</p>}
    </Reveal>
  )
}
