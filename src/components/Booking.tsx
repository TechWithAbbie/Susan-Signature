import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  service: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  location: z.string().trim().min(2).max(200),
  message: z.string().trim().max(1000).optional(),
});

const services = [
  "Bridal Makeup",
  "Occasion Makeup",
  "Hairstyling",
  "Gele Styling",
  "Bridal Beauty Package",
  "Travel Beauty Service",
];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const res = schema.safeParse(data);
    if (!res.success) {
      setError("Please complete all required fields correctly.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">Reserve Your Date</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-6 leading-tight">
            Book your <em className="italic text-gradient-gold">Glam look</em>
          </h2>
          <p className="text-coffee font-light leading-relaxed mb-8">
            Share a few details and Glam & Wow will personally reach out to confirm your appointment
            and walk you through the experience.
          </p>
          <div className="space-y-5">
            {[
              { t: "Consultation", d: "Personal call to tailor your look." },
              { t: "Trial Session", d: "Optional pre-event trial available." },
              { t: "Wedding Day", d: "Calm, on-time, picture perfect." },
            ].map((s, i) => (
              <div key={s.t} className="flex gap-4 p-5 bg-card border border-border">
                <span className="font-display text-2xl text-gold">0{i + 1}</span>
                <div>
                  <p className="text-espresso text-sm uppercase tracking-luxury">{s.t}</p>
                  <p className="text-sm text-mocha font-light mt-1">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-card border border-border p-8 lg:p-12 shadow-luxury">
          {submitted ? (
            <div className="text-center py-12 animate-fade-up">
              <CheckCircle2 className="mx-auto text-gold mb-6" size={56} />
              <h3 className="font-display text-3xl text-espresso mb-4">Thank you</h3>
              <p className="text-coffee font-light leading-relaxed max-w-md mx-auto">
                Thank you for booking with Glam & Wow. We will contact you shortly to confirm your
                appointment.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" type="text" />
                <Field label="Email" name="email" type="email" />
                <Field label="Phone Number" name="phone" type="tel" />
                <div>
                  <label className="block text-xs uppercase tracking-luxury text-coffee mb-2">
                    Preferred Service
                  </label>
                  <select
                    name="service"
                    required
                    className="w-full bg-cream border border-border px-4 py-3 text-espresso focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <Field label="Preferred Date" name="date" type="date" />
                <Field label="Preferred Time (UK)" name="time" type="time" />
              </div>
              <Field label="Location" name="location" type="text" placeholder="City / venue" />
              <div>
                <label className="block text-xs uppercase tracking-luxury text-coffee mb-2">
                  Message / Special Request
                </label>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1000}
                  className="w-full bg-cream border border-border px-4 py-3 text-espresso focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-espresso text-cream text-xs uppercase tracking-luxury hover:bg-coffee transition-colors shadow-soft hover:shadow-luxury"
              >
                Request Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-luxury text-coffee mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        maxLength={255}
        className="w-full bg-cream border border-border px-4 py-3 text-espresso focus:outline-none focus:border-gold transition-colors"
      />
    </div>
  );
}
