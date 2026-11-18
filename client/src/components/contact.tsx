import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function Contact() {
  const formStarted = useRef(false);

  const handleFormStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("contact_form_started", { location: "contact" });
  };

  return (
    <section id="contact" className="py-20 bg-navy-blue text-white scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">If you know a wonderful software company that we should meet, we'd be thrilled to speak.</p>
        </div>

        <div className="flex justify-center">
          <div className="bg-white/10 rounded-xl p-8 w-full max-w-2xl">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form
              action="https://formspree.io/f/xzzynlrg"
              method="POST"
              className="space-y-6"
              onChange={handleFormStart}
              onSubmit={() => {
                // Native validation runs first. This is an attempt, not delivery confirmation.
                handleFormStart();
                trackEvent("contact_form_submitted", { location: "contact" });
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue"
                  placeholder="Your full name"
                  required
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue"
                  placeholder="your.email@example.com"
                  required
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                <select 
                  id="subject"
                  name="subject"
                  className="w-full bg-white/20 border border-white/30 text-white rounded-md px-3 py-2 focus:ring-carolina-blue focus:border-carolina-blue"
                  required
                  data-testid="select-subject"
                  defaultValue=""
                >
                  <option value="" disabled>Select a topic...</option>
                  <option value="investor">Investment Opportunity</option>
                  <option value="business-owner">Business Owner</option>
                  <option value="partnership">Partnership</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue resize-none"
                  placeholder="Tell us more about your inquiry..."
                  rows={4}
                  required
                  data-testid="input-message"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-carolina-blue hover:bg-blue-600 text-white font-semibold py-3 px-6"
                data-testid="button-submit"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
          <div className="flex justify-center space-x-12">
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-carolina-blue mr-4" />
              <div>
                <div className="font-semibold">Email</div>
                <a href="mailto:joshua@longviewstreet.co" onClick={() => trackEvent("email_clicked", { location: "contact" })} className="text-carolina-blue hover:text-blue-300 transition-colors">joshua@longviewstreet.co</a>
              </div>
            </div>
            
            <div className="flex items-center">
              <MapPin className="w-6 h-6 text-carolina-blue mr-4" />
              <div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-300">Miami, FL</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
