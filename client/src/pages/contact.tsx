import { useState } from "react";
import { motion } from "framer-motion";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, Clock, Calendar, Send, Sparkles, CheckCircle2 } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiYoutube } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { PHOTOGRAPHER_INFO } from "@/lib/constants";
import { insertContactSchema } from "@shared/schema";
import type { InsertContact } from "@shared/schema";

export default function Contact() {
  const phoneDigits = (PHOTOGRAPHER_INFO.phone || "").replace(/\D/g, "");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      city: "",
      budget: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: api.contact.submit,
    onSuccess: () => {
      toast({
        title: "Booking inquiry sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error sending message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    // build email body (opens user's mail client with prefilled message; user must press Send)
    const lines = [
      "New Booking Enquiry from website:",
      `Name: ${data.name || "-"}`,
      `Phone: ${data.phone || "-"}`,
      `Email: ${data.email || "-"}`,
      `Event Type: ${data.eventType || "-"}`,
      `Event Date: ${data.eventDate || "-"}`,
      `City: ${data.city || "-"}`,
      `Budget: ${data.budget || "-"}`,
      `Message: ${data.message || "-"}`,
    ];

    const subject = `Booking Enquiry — ${data.name || "Client"}`;
    const body = encodeURIComponent(lines.join("\n"));
    const mailtoUrl = `mailto:${PHOTOGRAPHER_INFO.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

    try {
      window.location.href = mailtoUrl;
    } catch (err) {
      toast({
        title: "Could not open mail client",
        description: "Please copy the details and send an email manually.",
        variant: "destructive",
      });
    }

    contactMutation.mutate(data);
  };

  const whatsappMessage = encodeURIComponent(
    "Hi Himanshu, I'm interested in booking your photography services. Could you please share availability and packages?"
  );

  return (
    <div className="pt-16 bg-background min-h-screen">
      {/* ── Header Section ───────────────────────────── */}
      <section className="pt-12 pb-16 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-[hsl(38,92%,58%)]/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[hsl(38,92%,58%)] text-xs font-cinzel tracking-[0.35em] uppercase mb-3">
              Reserve Your Date
            </p>
            <h1 
              className="text-5xl sm:text-6xl font-bold mb-4 gradient-text-animated"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-testid="contact-title"
            >
              Book Now
            </h1>
            <div className="section-divider mb-5" />
            <p 
              className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-cormorant italic"
              data-testid="contact-subtitle"
            >
              Ready to create timeless memories? Fill in your event details below to check date availability and receive custom package pricing.
            </p>
          </motion.div>

          {/* ── Main Two-Column Layout ──────────────────── */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ── Left Column: Contact & Studio Info (5 cols) ── */}
            <motion.div
              className="lg:col-span-5 space-y-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Studio Info Card */}
              <div className="glass-gold rounded-3xl p-8 sm:p-9 border border-[hsl(38,92%,58%)]/25 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-[hsl(38,92%,58%)]" />
                  <h2 className="text-2xl font-playfair font-semibold text-foreground" data-testid="contact-info-title">
                    Get in Touch
                  </h2>
                </div>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[hsl(38,92%,58%)]/15 border border-[hsl(38,92%,58%)]/30 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[hsl(38,92%,58%)]" />
                    </div>
                    <div>
                      <h3 className="text-xs uppercase font-cinzel text-muted-foreground tracking-wider mb-1">Direct Call</h3>
                      <a href={`tel:${phoneDigits}`} className="text-base font-semibold text-foreground hover:text-[hsl(38,92%,58%)] transition-colors block" data-testid="contact-phone">
                        {PHOTOGRAPHER_INFO.phone}
                      </a>
                      <span className="text-xs text-muted-foreground">Available 24/7 for booking inquiries</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[hsl(38,92%,58%)]/15 border border-[hsl(38,92%,58%)]/30 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[hsl(38,92%,58%)]" />
                    </div>
                    <div>
                      <h3 className="text-xs uppercase font-cinzel text-muted-foreground tracking-wider mb-1">Email Inquiry</h3>
                      <a href={`mailto:${PHOTOGRAPHER_INFO.email}`} className="text-base font-semibold text-foreground hover:text-[hsl(38,92%,58%)] transition-colors block" data-testid="contact-email">
                        {PHOTOGRAPHER_INFO.email}
                      </a>
                      <span className="text-xs text-muted-foreground">We typically reply within 24 hours</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[hsl(38,92%,58%)]/15 border border-[hsl(38,92%,58%)]/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[hsl(38,92%,58%)]" />
                    </div>
                    <div>
                      <h3 className="text-xs uppercase font-cinzel text-muted-foreground tracking-wider mb-1">Studio Location</h3>
                      <p className="text-sm font-medium text-foreground" data-testid="contact-address">
                        {PHOTOGRAPHER_INFO.address}
                      </p>
                      <span className="text-xs text-muted-foreground">Available for destination shoots worldwide</span>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[hsl(38,92%,58%)]/15 border border-[hsl(38,92%,58%)]/30 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[hsl(38,92%,58%)]" />
                    </div>
                    <div>
                      <h3 className="text-xs uppercase font-cinzel text-muted-foreground tracking-wider mb-1">Studio Hours</h3>
                      <p className="text-sm font-medium text-foreground">Mon – Sat: 9:00 AM – 9:00 PM</p>
                      <span className="text-xs text-muted-foreground">Sunday: By prior appointment</span>
                    </div>
                  </div>
                </div>

                {/* Instant Connect Buttons */}
                <div className="mt-8 pt-6 border-t border-border/60">
                  <h3 className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground mb-4">
                    Instant Connect
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <a
                      href={`tel:${phoneDigits}`}
                      data-testid="link-call"
                      className="flex flex-col items-center justify-center py-3 px-2 rounded-xl bg-card border border-border hover:border-blue-500/50 hover:bg-blue-500/10 transition-all text-xs font-medium text-foreground group"
                    >
                      <Phone className="w-5 h-5 text-blue-400 mb-1 group-hover:scale-110 transition-transform" />
                      <span>Call</span>
                    </a>

                    <a
                      href={`${PHOTOGRAPHER_INFO.whatsapp}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-whatsapp"
                      className="flex flex-col items-center justify-center py-3 px-2 rounded-xl bg-card border border-border hover:border-green-500/50 hover:bg-green-500/10 transition-all text-xs font-medium text-foreground group"
                    >
                      <SiWhatsapp className="w-5 h-5 text-green-400 mb-1 group-hover:scale-110 transition-transform" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={PHOTOGRAPHER_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-instagram"
                      className="flex flex-col items-center justify-center py-3 px-2 rounded-xl bg-card border border-border hover:border-pink-500/50 hover:bg-pink-500/10 transition-all text-xs font-medium text-foreground group"
                    >
                      <SiInstagram className="w-5 h-5 text-pink-400 mb-1 group-hover:scale-110 transition-transform" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href={PHOTOGRAPHER_INFO.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-youtube"
                      className="flex flex-col items-center justify-center py-3 px-2 rounded-xl bg-card border border-border hover:border-red-500/50 hover:bg-red-500/10 transition-all text-xs font-medium text-foreground group"
                    >
                      <SiYoutube className="w-5 h-5 text-red-400 mb-1 group-hover:scale-110 transition-transform" />
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="rounded-2xl p-5 border border-[hsl(38,92%,58%)]/20 bg-card/60 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[hsl(38,92%,58%)] shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Satisfaction Guaranteed:</strong> Every booking includes pre-shoot consultation, expert direction, and high-resolution master retouched files.
                </p>
              </div>
            </motion.div>

            {/* ── Right Column: Booking Form Card (7 cols) ── */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="glass-gold rounded-3xl p-8 sm:p-10 border-2 border-[hsl(38,92%,58%)]/35 shadow-[0_12px_45px_rgba(0,0,0,0.85)] relative overflow-hidden">
                {/* Form Heading */}
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-foreground mb-2 flex items-center gap-3">
                    <span>Booking Inquiry</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[hsl(38,92%,58%)] animate-pulse" />
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Please provide your event details. We'll get back with date confirmation & packages.
                  </p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="contact-form">
                    {/* Honeypot field for spam protection */}
                    <input 
                      type="text" 
                      name="website" 
                      className="hidden" 
                      tabIndex={-1} 
                      autoComplete="off" 
                    />
                    
                    {/* Row 1: Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              Full Name <span className="text-[hsl(38,92%,58%)]">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g. Rahul Sharma" 
                                {...field} 
                                value={field.value || ""}
                                className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus-visible:!bg-[#1a1a1a] focus-visible:border-[hsl(38,92%,58%)] focus-visible:ring-1 focus-visible:ring-[hsl(38,92%,58%)]/50 transition-all text-sm shadow-inner"
                                data-testid="input-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              Phone Number <span className="text-[hsl(38,92%,58%)]">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="+91 98765 43210" 
                                {...field} 
                                value={field.value || ""}
                                className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus-visible:!bg-[#1a1a1a] focus-visible:border-[hsl(38,92%,58%)] focus-visible:ring-1 focus-visible:ring-[hsl(38,92%,58%)]/50 transition-all text-sm shadow-inner"
                                data-testid="input-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    {/* Row 2: Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                            Email Address <span className="text-[hsl(38,92%,58%)]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="name@example.com" 
                              {...field} 
                              value={field.value || ""}
                              className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus-visible:!bg-[#1a1a1a] focus-visible:border-[hsl(38,92%,58%)] focus-visible:ring-1 focus-visible:ring-[hsl(38,92%,58%)]/50 transition-all text-sm shadow-inner"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Row 3: Event Type & Event Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="eventType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              Event Type <span className="text-[hsl(38,92%,58%)]">*</span>
                            </FormLabel>
                            <FormControl>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value || ""}
                                data-testid="select-event-type"
                              >
                                <SelectTrigger className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium focus:border-[hsl(38,92%,58%)] focus:ring-1 focus:ring-[hsl(38,92%,58%)]/50 transition-all text-sm">
                                  <SelectValue placeholder="Select event type" />
                                </SelectTrigger>
                                <SelectContent className="!bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white shadow-2xl">
                                  <SelectItem value="wedding" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Wedding Shoot</SelectItem>
                                  <SelectItem value="pre-wedding" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Pre-Wedding Shoot</SelectItem>
                                  <SelectItem value="engagement" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Engagement Ceremony</SelectItem>
                                  <SelectItem value="haldi" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Haldi Ceremony</SelectItem>
                                  <SelectItem value="mehndi" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Mehndi Celebration</SelectItem>
                                  <SelectItem value="baby-shower" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Baby Shower</SelectItem>
                                  <SelectItem value="maternity" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Maternity Shoot</SelectItem>
                                  <SelectItem value="newborn" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Newborn & Toddler</SelectItem>
                                  <SelectItem value="family" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Family Portrait</SelectItem>
                                  <SelectItem value="corporate" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Corporate Event</SelectItem>
                                  <SelectItem value="other" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">Other Event</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="eventDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              Event Date
                            </FormLabel>
                            <FormControl>
                              <Controller
                                control={form.control}
                                name="eventDate"
                                render={({ field: ctlField }) => (
                                  <div className="relative">
                                    <DatePicker
                                      selected={ctlField.value ? new Date(ctlField.value) : null}
                                      onChange={(d) => {
                                        if (!d) return ctlField.onChange("");
                                        const iso = d.toISOString().slice(0, 10);
                                        ctlField.onChange(iso);
                                      }}
                                      placeholderText="Select date"
                                      dateFormat="dd MMM yyyy"
                                      minDate={new Date()}
                                      className="h-12 w-full px-4 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus:border-[hsl(38,92%,58%)] focus:outline-none focus:ring-1 focus:ring-[hsl(38,92%,58%)]/50 transition-all text-sm"
                                      data-testid="input-event-date"
                                    />
                                    <Calendar className="w-4 h-4 text-[hsl(38,92%,58%)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                  </div>
                                )}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    {/* Row 4: City & Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              City / Location
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g. Satna, Rewa, Jabalpur" 
                                {...field} 
                                value={field.value || ""}
                                className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus-visible:!bg-[#1a1a1a] focus-visible:border-[hsl(38,92%,58%)] focus-visible:ring-1 focus-visible:ring-[hsl(38,92%,58%)]/50 transition-all text-sm shadow-inner"
                                data-testid="input-city"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                              Estimated Budget
                            </FormLabel>
                            <FormControl>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value || ""}
                                data-testid="select-budget"
                              >
                                <SelectTrigger className="h-12 rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium focus:border-[hsl(38,92%,58%)] focus:ring-1 focus:ring-[hsl(38,92%,58%)]/50 transition-all text-sm">
                                  <SelectValue placeholder="Select budget range" />
                                </SelectTrigger>
                                <SelectContent className="!bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white shadow-2xl">
                                  <SelectItem value="10000-25000" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">₹10,000 – ₹25,000</SelectItem>
                                  <SelectItem value="25000-50000" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">₹25,000 – ₹50,000</SelectItem>
                                  <SelectItem value="50000-100000" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">₹50,000 – ₹1,00,000</SelectItem>
                                  <SelectItem value="100000+" className="hover:!bg-[hsl(38,92%,58%)]/20 focus:!bg-[hsl(38,92%,58%)]/20 focus:!text-white cursor-pointer">₹1,00,000+ (Luxury Complete Coverage)</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    {/* Row 5: Message */}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-cinzel uppercase tracking-wider text-muted-foreground">
                            Special Requirements / Message
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4}
                              placeholder="Tell us about your ceremony vision, venue, preferred shoot timings, or any questions..."
                              {...field} 
                              value={field.value || ""}
                              className="rounded-xl !bg-[#141414] border border-[hsl(38,92%,58%)]/30 !text-white font-medium placeholder:!text-white/45 focus-visible:!bg-[#1a1a1a] focus-visible:border-[hsl(38,92%,58%)] focus-visible:ring-1 focus-visible:ring-[hsl(38,92%,58%)]/50 transition-all text-sm resize-none shadow-inner"
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button 
                        type="submit" 
                        className="btn-gold w-full h-12 rounded-xl font-semibold text-base shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-[1.01]"
                        disabled={contactMutation.isPending}
                        data-testid="button-submit-contact"
                      >
                        <Send className="w-4 h-4" />
                        {contactMutation.isPending ? "Sending Inquiry..." : "Submit Booking Request"}
                      </Button>
                    </div>
                    
                    <p className="text-xs text-muted-foreground/80 text-center font-cormorant italic pt-1">
                      No spam guarantee. We respect your privacy and will contact you only regarding this booking inquiry.
                    </p>
                  </form>
                </Form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Google Maps Section ──────────────────────── */}
      <section className="py-16 border-t border-border/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold mb-3 gradient-text-animated">
              Find Our Studio
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto font-cormorant italic">
              Located in Satna, Madhya Pradesh. Available for pre-booking consultations and albums pickup.
            </p>
          </motion.div>
          
          <motion.div 
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-[hsl(38,92%,58%)]/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116360.37517658097!2d80.7505193!3d24.5714081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39847f9f38166929%3A0xc3c544fa23c5d79!2sSatna%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="380"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
              data-testid="google-maps-embed"
            />
            <div className="absolute top-4 left-4 bg-card/90 text-foreground border border-[hsl(38,92%,58%)]/30 backdrop-blur-md rounded-xl p-3 shadow-xl">
              <div className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2 text-[hsl(38,92%,58%)]" />
                <span className="font-semibold text-xs tracking-wide">Himanshu Photography · Satna, MP</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
