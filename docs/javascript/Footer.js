const footer = document.getElementById("footer");
footer.innerHTML = `
<footer class="bg-white border-t border-gray-200">
  <div class="mx-auto max-w-7xl px-6 pt-16 pb-10">
    <div class="grid lg:grid-cols-12 gap-10">
      <div class="lg:col-span-4" data-aos="fade-up">
        <a href="index.html" class="inline-flex items-center gap-3">
          <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-[#228B22] text-white rounded-xl">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <div class="leading-tight">
            <p class="text-lg font-bold text-gray-900">EmeraldGuard</p>
            <p class="text-sm text-gray-600">Pest Control Services</p>
          </div>
        </a>

        <p class="mt-5 text-gray-600 max-w-sm">
          Premium pest protection for homes and businesses. Clear communication, dependable results, and service backed by a simple guarantee.
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <a href="#" class="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#228B22]/40 hover:text-[#228B22] transition">
            <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" class="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#228B22]/40 hover:text-[#228B22] transition">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" class="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#228B22]/40 hover:text-[#228B22] transition">
            <i class="fa-brands fa-x-twitter"></i>
          </a>
          <a href="#" class="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#228B22]/40 hover:text-[#228B22] transition">
            <i class="fa-brands fa-youtube"></i>
          </a>
          <a href="#" class="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#228B22]/40 hover:text-[#228B22] transition">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>
        </div>

         <div class="mt-8 bg-gray-900 text-white p-6 rounded-2xl">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-white text-[#228B22] rounded-xl">
              <i class="fa-solid fa-paper-plane"></i>
            </div>
            <div>
              <h4 class="text-lg font-bold">Get updates</h4>
              <p class="mt-1 text-white/80 text-sm">Seasonal tips and pest prevention reminders.</p>
            </div>
          </div>

          <form class="mt-5 flex gap-3">
            <input type="email" required placeholder="Email address" class="w-full bg-white/10 border border-white/15 text-white placeholder:text-white/60 px-4 py-3 rounded-xl outline-none focus:border-white/30">
            <button type="submit" class="bg-white text-[#228B22] px-5 py-3 font-semibold rounded-xl hover:bg-white/90 transition">
              Subscribe
            </button>
          </form>
        </div>
        
      </div>

      <div class="lg:col-span-5 grid sm:grid-cols-2 gap-10" data-aos="fade-up" data-aos-delay="100">
        <div>
          <h3 class="text-gray-900 font-bold text-lg">Services</h3>
          <ul class="mt-4 space-y-3">
            <li><a href="ants.html" class="text-gray-600 hover:text-[#228B22] transition">Ant Control</a></li>
            <li><a href="bed-bugs.html" class="text-gray-600 hover:text-[#228B22] transition">Bed Bug Treatment</a></li>
            <li><a href="roaches.html" class="text-gray-600 hover:text-[#228B22] transition">Roach Removal</a></li>
            <li><a href="rodents.html" class="text-gray-600 hover:text-[#228B22] transition">Rodent Control</a></li>
            <li><a href="mosquitoes.html" class="text-gray-600 hover:text-[#228B22] transition">Mosquito Reduction</a></li>
            <li><a href="spiders.html" class="text-gray-600 hover:text-[#228B22] transition">Spider Control</a></li>
            <li><a href="yellow-jackets.html" class="text-gray-600 hover:text-[#228B22] transition">Yellow Jackets</a></li>
            <li><a href="fleas.html" class="text-gray-600 hover:text-[#228B22] transition">Flea Treatment</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-gray-900 font-bold text-lg">Company</h3>
          <ul class="mt-4 space-y-3">
            <li><a href="about.html" class="text-gray-600 hover:text-[#228B22] transition">About</a></li>
            <li><a href="faq.html" class="text-gray-600 hover:text-[#228B22] transition">FAQ</a></li>
            <li><a href="contact.html" class="text-gray-600 hover:text-[#228B22] transition">Contact</a></li>
            <li><a href="index.html" class="text-gray-600 hover:text-[#228B22] transition">Home</a></li>
          </ul>
        </div>
      </div>

      <div class="lg:col-span-3" data-aos="fade-up" data-aos-delay="150">
        <h3 class="text-gray-900 font-bold text-lg">Get in touch</h3>

        <div class="mt-4 space-y-4">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-[#228B22]/10 text-[#228B22] rounded-xl">
              <i class="fa-solid fa-phone"></i>
            </div>
            <div>
              <p class="text-sm text-gray-600">Phone</p>
              <a href="tel:+15552478921" class="font-semibold text-gray-900 hover:text-[#228B22] transition">(555) 247-8921</a>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-[#228B22]/10 text-[#228B22] rounded-xl">
              <i class="fa-solid fa-envelope"></i>
            </div>
            <div>
              <p class="text-sm text-gray-600">Email</p>
              <a href="mailto:hello@emeraldguardpest.com" class="font-semibold text-gray-900 hover:text-[#228B22] transition">
                hello@emeraldguardpest.com
              </a>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-[#228B22]/10 text-[#228B22] rounded-xl">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <div>
              <p class="text-sm text-gray-600">Service area</p>
              <p class="font-semibold text-gray-900">Serving nearby neighborhoods</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="w-10 h-10 shrink-0 flex items-center justify-center bg-[#228B22]/10 text-[#228B22] rounded-xl">
              <i class="fa-solid fa-clock"></i>
            </div>
            <div>
              <p class="text-sm text-gray-600">Hours</p>
              <p class="font-semibold text-gray-900">Mon–Fri: 8:00am – 6:00pm</p>
            </div>
          </div>
        </div>

       
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between justify-center items-center text-center gap-4">
      <p class="text-gray-600 text-sm">
        © <span id="year"></span> EmeraldGuard Pest Control. All rights reserved.
      </p>

      <div class="flex flex-wrap gap-5 text-sm">
        <a href="#" class="text-gray-600 hover:text-[#228B22] transition">Privacy Policy</a>
        <a href="#" class="text-gray-600 hover:text-[#228B22] transition">Terms</a>
        <a href="contact.html" class="text-gray-600 hover:text-[#228B22] transition">Support</a>
      </div>
    </div>
  </div>
</footer>

<script>
  document.getElementById("year").textContent = new Date().getFullYear();
</script>

`;
