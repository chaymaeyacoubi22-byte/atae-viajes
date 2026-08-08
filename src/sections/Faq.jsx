import { useState } from "react";

const questions = [
  {
    question: "Quels services proposez-vous ?",
    answer:
      "Nous proposons des programmes pour l'Omra et le Hajj avec accompagnement et organisation du voyage.",
  },
  {
    question: "Comment puis-je réserver ?",
    answer:
      "Vous pouvez nous contacter directement par téléphone, email ou via le formulaire de contact.",
  },
  {
    question: "Comment obtenir plus d'informations sur les programmes ?",
    answer:
      "Notre équipe est disponible pour vous présenter les programmes et répondre à toutes vos questions.",
  },
  {
    question: "Comment contacter Atae Viajes ?",
    answer:
      "Vous pouvez nous joindre au 0700770011 ou par email à info@ataeviajes.com.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4E5CE] via-[#EBD4B2] to-[#F4E5CE] py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-4xl px-6">

        <div className="text-center">

          <span className="text-sm font-bold uppercase tracking-[5px] text-[#6B0F1A]">
            FAQ
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#4A0710] md:text-5xl">
            Questions fréquentes
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-14 bg-[#D4AF37]" />
          </div>

          <p className="mt-6 text-[#5C4636]">
            Retrouvez les réponses aux questions les plus fréquentes.
          </p>

        </div>

        <div className="mt-12 space-y-4">

          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#FFFDF8] shadow-sm"
              >

                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >

                  <span className="font-semibold text-[#4A0710]">
                    {item.question}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-[#F4D98B]">
                    {isOpen ? "−" : "+"}
                  </span>

                </button>

                {isOpen && (
                  <div className="border-t border-[#D4AF37]/20 px-6 py-5 text-sm leading-7 text-[#5C4636]">
                    {item.answer}
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Faq;