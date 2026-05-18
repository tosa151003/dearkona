import { motion } from 'motion/react';

export function LoveLetter() {
  return (
    <section className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent" />
        
        <h2 className="text-3xl md:text-5xl font-serif text-white/90 mb-8 font-light italic">
          Dear Kona Habiba,
        </h2>
        
        <div className="space-y-6 text-lg md:text-xl text-neutral-300 font-light leading-relaxed font-serif">
          <p>
            I wanted to create something special, something that could capture even a fraction of what you mean to me. Words often fail to express the depth of my heart, so I thought maybe music, colors, and a digital canvas could speak for me.
          </p>
          <p>
            You are the quiet peace in a chaotic world, the soft light that makes everything feel warm. Every moment spent with you, or even just thinking about you, is a moment I treasure. You are not just someone I love; you are my favorite part of reality.
          </p>
          <p>
            Thank you for being you. For your smile, your warmth, and the beautiful soul that you are. I hope this little webpage brings a smile to your face, just as you bring endless smiles to mine.
          </p>
        </div>

        <div className="mt-12 text-pink-300/80 italic font-serif text-xl">
          Forever yours.
        </div>
      </motion.div>
    </section>
  );
}
