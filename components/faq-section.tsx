"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"

export function FAQSection() {
  const faqs = [
    {
      question: "How quickly can you come?",
      answer:
        "We offer same-day service in most cases. Text us a photo in the morning and we can often arrive the same day. Typical response time is 5 minutes, and we can usually schedule within 24 hours. For urgent needs, call us directly at (770) 539-5072.",
    },
    {
      question: "Do I need to be home?",
      answer:
        "Yes, we require someone to be present during the removal for safety and verification purposes. You can show us the items and then relax while we do the heavy lifting. We'll handle everything from there!",
    },
    {
      question: "What can't you take?",
      answer:
        "We can take almost everything! However, we cannot accept hazardous materials (paint, chemicals, batteries), liquids in containers, or items containing refrigerants (unless properly drained). We'll let you know immediately if something cannot be hauled.",
    },
    {
      question: "How do you price?",
      answer:
        "We provide upfront, transparent pricing based on the volume and weight of your junk. Send us a photo and we'll give you an instant quote with no hidden fees. Final price is confirmed before work begins, so you know exactly what you're paying.",
    },
    {
      question: "Do you recycle?",
      answer:
        "Absolutely! We're committed to eco-friendly disposal. We recycle and donate items whenever possible. Approximately 60% of what we haul is either recycled or donated to local charities. We minimize landfill waste whenever we can.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We're based in Norcross and serve the entire Atlanta Metro area. Our main service areas include Norcross, Alpharetta, Atlanta, Roswell, Duluth, Sandy Springs, and surrounding communities. Call (770) 539-5072 to confirm service to your area.",
    },
    {
      question: "Do you provide same-day service?",
      answer:
        "Yes! Same-day service is available based on our schedule. The earlier you contact us, the better chance we have of fitting you in the same day. We typically have 2-3 trucks available daily for same-day service.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, credit cards, debit cards, and digital payment methods. Payment is due upon completion of the job. We'll provide a receipt for your records.",
    },
  ]

  return (
    <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-600 text-lg md:text-xl">
            Have questions? We've got answers. Can't find what you're looking for?{" "}
            <a href="tel:7705395072" className="text-orange-600 hover:text-orange-700 font-semibold">
              Call us at (770) 539-5072
            </a>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-white border border-gray-200 rounded-lg px-6 hover:border-orange-300 transition-colors"
              >
                <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:text-orange-600 transition py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
