import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MapPin, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for your interest. We'll get back to you soon.",
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-navy-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Interested in learning more about Longview Street Partners? 
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
            <div className="space-y-6">
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-carolina-blue mr-4" />
                <div>
                  <div className="font-semibold">Email</div>
                  <a href="mailto:josh@longviewstreetpartners.com" className="text-carolina-blue hover:text-blue-300 transition-colors">
                    josh@longviewstreetpartners.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-carolina-blue mr-4" />
                <div>
                  <div className="font-semibold">Location</div>
                  <div className="text-gray-300">Miami, FL</div>
                </div>
              </div>

              <div className="flex items-center">
                <Linkedin className="w-6 h-6 text-carolina-blue mr-4" />
                <div>
                  <div className="font-semibold">LinkedIn</div>
                  <a href="#" className="text-carolina-blue hover:text-blue-300 transition-colors">
                    Joshua Carmenate
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white/10 rounded-lg">
              <h4 className="font-bold text-lg mb-4">For Investors</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Interested in learning more about search fund investment opportunities? 
                We're actively building our investor network and would welcome the opportunity 
                to discuss our approach and share our investment materials.
              </p>
            </div>

            <div className="mt-6 p-6 bg-white/10 rounded-lg">
              <h4 className="font-bold text-lg mb-4">For Business Owners</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Considering a transition for your B2B SaaS business? We offer a unique alternative 
                to traditional buyers, with a commitment to preserving your company's culture 
                and values while driving sustainable growth.
              </p>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue"
                  placeholder="Your full name"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white focus:ring-carolina-blue focus:border-carolina-blue">
                    <SelectValue placeholder="Select a topic..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="investor">Investment Opportunity</SelectItem>
                    <SelectItem value="business-owner">Business Owner</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-gray-300 focus:ring-carolina-blue focus:border-carolina-blue resize-none"
                  placeholder="Tell us more about your inquiry..."
                  rows={4}
                  required
                />
              </div>
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-carolina-blue hover:bg-blue-600 text-white font-semibold py-3 px-6"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
