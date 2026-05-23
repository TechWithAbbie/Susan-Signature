import { Clock, Calendar, Users, AlertCircle } from "lucide-react";

const policies = [
  {
    icon: Calendar,
    title: "Appointment Changes",
    text: "If any changes need to be made to your appointment, please notify us at least 24 hours in advance in order to avoid additional charges.",
  },
  {
    icon: Clock,
    title: "Punctuality",
    text: "Please arrive on time for your appointment. Arriving late will cut into your appointment time and may result in additional charges. A 15 minute grace period is allowed.",
  },
  {
    icon: Users,
    title: "Guests",
    text: "For purposes of safety and sanitation, we cannot allow more than one guest per room.",
  },
  {
    icon: AlertCircle,
    title: "Cancellations",
    text: "Cancellations made within 24 hours of your appointment result in a loss of deposit. You may reschedule once with at least 48 hours notice.",
  },
];

export default function Policies() {
  return (
    <section id="policies" className="py-24 lg:py-32 bg-gradient-luxury">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">Studio Policies</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-5">
            Policies & <em className="italic text-gradient-gold">reminders</em>
          </h2>
          <p className="text-coffee font-light">
            A few gentle notes to help your appointment run beautifully.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {policies.map((p) => (
            <div
              key={p.title}
              className="bg-card border border-border p-8 shadow-soft hover:shadow-luxury transition-shadow"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-12 h-12 rounded-full bg-champagne flex items-center justify-center text-espresso">
                  <p.icon size={20} />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-espresso mb-3">{p.title}</h3>
                  <p className="text-sm text-mocha leading-relaxed font-light">{p.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-12 text-xs uppercase tracking-luxury text-gold">
          @susan_signature
        </p>
      </div>
    </section>
  );
}
