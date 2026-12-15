import { MessageSquare, Phone } from 'lucide-react';
import { CONTACT_PEOPLE } from '../data/weddingData';

export function FamilyContactCard() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7214]">
          Direct Contacts
        </p>
        <h2
          id="contact-heading"
          className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-1"
        >
          Guest Assistance &amp; Contact
        </h2>
        <p className="mt-1.5 text-sm text-[#4B363A]">
          Reach out directly for travel, accommodation, or ceremony details.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONTACT_PEOPLE.map((contact) => (
          <div
            key={contact.id}
            className="rounded-xl border border-[#C59B27]/30 bg-[#F5EFE6]/70 p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <p className="text-xs font-medium text-[#9A7214]">{contact.label}</p>
              <p className="font-serif text-lg font-semibold text-[#2A1B1E] tabular-nums mt-0.5">
                {contact.phoneDisplay}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={contact.telHref}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#6B1D2F] text-[#FDFBF7] text-xs sm:text-sm font-medium hover:bg-[#4A101D] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C59B27]"
              >
                <Phone className="w-4 h-4 text-[#E5C76B]" />
                <span>Call</span>
              </a>

              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#C59B27]/45 bg-[#FDFBF7] text-[#6B1D2F] text-xs sm:text-sm font-medium hover:bg-[#F5EFE6] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C59B27]"
              >
                <MessageSquare className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
