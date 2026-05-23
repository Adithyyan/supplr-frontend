<template>
  <div class="pt-24 pb-20">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <div class="tag-cyan mb-4 inline-block">Contact</div>
        <h1 class="section-heading mb-4">Let's talk</h1>
        <p class="section-subheading mx-auto">Have questions? Want a demo? We'd love to hear from you.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Form -->
        <div class="glass-card p-7">
          <h2 class="font-display text-xl font-bold text-white mb-6">Send us a message</h2>
          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">First Name</label>
                <input v-model="form.firstName" type="text" placeholder="John" class="input-field" required />
              </div>
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">Last Name</label>
                <input v-model="form.lastName" type="text" placeholder="Doe" class="input-field" required />
              </div>
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">Email</label>
              <input v-model="form.email" type="email" placeholder="you@company.com" class="input-field" required />
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">Phone</label>
              <input v-model="form.phone" type="tel" placeholder="+91 98765 43210" class="input-field" />
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">I am a...</label>
              <select v-model="form.type" class="input-field">
                <option value="">Select type</option>
                <option value="restaurant">Restaurant / Hotel / Cafe</option>
                <option value="supplier">Distributor / Supplier</option>
                <option value="investor">Investor</option>
                <option value="partner">Partner</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">Message</label>
              <textarea
                v-model="form.message"
                placeholder="Tell us how we can help..."
                rows="4"
                class="input-field resize-none"
                required
              />
            </div>

            <div v-if="submitted" class="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm flex items-center gap-2">
              <CheckCircle2 class="w-5 h-5 shrink-0" />
              Message sent! We'll get back to you within 24 hours.
            </div>

            <button type="submit" class="btn-primary w-full justify-center py-3.5" :disabled="submitting">
              <Loader2 v-if="submitting" class="w-4 h-4 animate-spin" />
              <span v-else>Send Message <Send class="w-4 h-4" /></span>
            </button>
          </form>
        </div>

        <!-- Info -->
        <div class="space-y-6">
          <div class="glass-card p-6">
            <h3 class="font-semibold text-white mb-4">Get in touch</h3>
            <div class="space-y-4">
              <div v-for="info in contactInfo" :key="info.label" class="flex items-start gap-4">
                <div class="w-9 h-9 rounded-xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                  <component :is="info.icon" class="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <div class="text-slate-400 text-xs uppercase tracking-wider mb-0.5">{{ info.label }}</div>
                  <div class="text-white text-sm">{{ info.value }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="glass-card p-6">
            <h3 class="font-semibold text-white mb-4">Request a demo</h3>
            <p class="text-slate-400 text-sm mb-4 leading-relaxed">
              See Supplr in action. We'll walk you through the full platform tailored to your business needs.
            </p>
            <RouterLink to="/register" class="btn-primary w-full justify-center py-3">
              Book a Free Demo <ArrowRight class="w-4 h-4" />
            </RouterLink>
          </div>

          <div class="glass-card p-6">
            <h3 class="font-semibold text-white mb-4">We're based in</h3>
            <div class="flex items-start gap-3">
              <MapPin class="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <div class="text-white text-sm font-medium">Kochi, Kerala, India</div>
                <div class="text-slate-400 text-sm">Serving restaurants and distributors across Kerala</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { CheckCircle2, Loader2, Send, Mail, Phone, MessageSquare, ArrowRight, MapPin } from 'lucide-vue-next';

const form = ref({ firstName: '', lastName: '', email: '', phone: '', type: '', message: '' });
const submitting = ref(false);
const submitted = ref(false);

const contactInfo = [
  { label: 'Email', value: 'hello@supplr.in', icon: Mail },
  { label: 'Phone', value: '+91 98765 43210', icon: Phone },
  { label: 'WhatsApp', value: 'Chat with us', icon: MessageSquare },
];

const handleSubmit = async () => {
  submitting.value = true;
  await new Promise((resolve) => { setTimeout(resolve, 1500); });
  submitted.value = true;
  submitting.value = false;
  form.value = { firstName: '', lastName: '', email: '', phone: '', type: '', message: '' };
};
</script>
