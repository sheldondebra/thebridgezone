import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface GeneralFormProps {
  defaultType?: string;
  onClose?: () => void;
}

const inquiryTypes = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'volunteer', label: 'Volunteer' },
  { value: 'donate', label: 'Make a Donation' },
  { value: 'partner', label: 'Partnership Opportunity' },
  { value: 'event', label: 'Event Registration' },
  { value: 'tour', label: 'Heritage Tour Inquiry' },
  { value: 'education', label: 'Education Program' },
  { value: 'media', label: 'Media/Press Inquiry' },
];

const GeneralForm = ({ defaultType = 'general', onClose }: GeneralFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: defaultType,
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || null,
          inquiry_type: formData.type,
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        });

      if (error) throw error;

      const successTitles: Record<string, string> = {
        donate: "✓ Donation Inquiry Received!",
        volunteer: "✓ Volunteer Application Received!",
        partner: "✓ Partnership Inquiry Received!",
        event: "✓ Event Registration Received!",
        tour: "✓ Tour Inquiry Received!",
        education: "✓ Education Inquiry Received!",
        media: "✓ Media Inquiry Received!",
        general: "✓ Message Sent Successfully!",
      };

      const successTitle = successTitles[formData.type] || "✓ Message Sent Successfully!";

      toast({
        title: successTitle,
        description: "Our team will be in touch shortly.",
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        type: defaultType,
        subject: '',
        message: '',
      });
      if (onClose) onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
            Full Name *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            required
            className="font-montserrat"
          />
        </div>
        <div>
          <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
            Email Address *
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="your@email.com"
            required
            className="font-montserrat"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
            Phone Number
          </label>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+1 (555) 000-0000"
            className="font-montserrat"
          />
        </div>
        <div>
          <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
            Inquiry Type *
          </label>
          <Select
            value={formData.type}
            onValueChange={(value) => setFormData({ ...formData, type: value })}
          >
            <SelectTrigger className="font-montserrat">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {inquiryTypes.map((type) => (
                <SelectItem key={type.value} value={type.value} className="font-montserrat">
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
          Subject *
        </label>
        <Input
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="What is this about?"
          required
          className="font-montserrat"
        />
      </div>

      <div>
        <label className="font-montserrat text-sm font-medium text-foreground block mb-2">
          Message *
        </label>
        <Textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us more about your inquiry..."
          rows={5}
          required
          className="font-montserrat resize-none"
        />
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
};

export default GeneralForm;
