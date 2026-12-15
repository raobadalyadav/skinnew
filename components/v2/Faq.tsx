import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

// The design's FAQ list on shadcn's Accordion (first item open by default)
export default function Faq({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  if (!items.length) return null;
  return (
    <Accordion defaultValue={[items[0].question]} className={cn("border-b border-mist", className)}>
      {items.map((f) => (
        <AccordionItem key={f.question} value={f.question} className="border-t border-mist">
          <AccordionTrigger className="items-center gap-6 rounded-none py-6 font-bodoni text-[19px] font-normal uppercase leading-tight text-ink hover:no-underline sm:text-xl **:data-[slot=accordion-trigger-icon]:size-10 **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:border **:data-[slot=accordion-trigger-icon]:border-ink **:data-[slot=accordion-trigger-icon]:p-3 **:data-[slot=accordion-trigger-icon]:text-ink">
            {f.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-[720px] pb-7 pr-16 font-garamond text-lg leading-[1.55] text-bark">
            {f.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
