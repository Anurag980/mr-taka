export default function MrTakaWebsite() {
    const tastingMenu = [
      {
        course: "Small Plates",
        items: [
          { name: "Taka Crispy Lotus", description: "Crispy lotus root, chili honey, sesame", price: "$14" },
          { name: "Miso Butter Corn", description: "Charred sweet corn, miso butter, scallion", price: "$12" },
        ],
      },
      {
        course: "Signature",
        items: [
          { name: "Robata Salmon", description: "Soy glaze, pickled cucumber, jasmine rice", price: "$28" },
          { name: "Wagyu Udon", description: "Hand-cut noodles, shiitake, truffle broth", price: "$34" },
        ],
      },
      {
        course: "Dessert",
        items: [
          { name: "Black Sesame Tiramisu", description: "Mascarpone, espresso, sesame crumble", price: "$11" },
        ],
      },
    ];
  
    const aLaCarte = {
      starters: [
        ["Hamachi Crudo", "Yuzu, radish, micro herbs", "$18"],
        ["Tokyo Dumplings", "Chicken, ginger, ponzu", "$16"],
        ["Tempura Cauliflower", "Spicy aioli, lime", "$15"],
      ],
      mains: [
        ["Miso Black Cod", "Baby bok choy, ginger broth", "$32"],
        ["Mr Taka Ramen", "Slow-braised beef, ajitama, scallion", "$24"],
        ["Grilled Ribeye", "Wasabi mash, shishito peppers", "$39"],
      ],
      desserts: [
        ["Matcha Cheesecake", "White chocolate, berry compote", "$10"],
        ["Yuzu Sorbet", "Citrus glass, mint", "$9"],
      ],
    };
  
    const nav = ["Home", "Menu", "About", "Private Dining", "Reservations"];
  
    return (
      <div className="min-h-screen bg-[#eef3ef] text-stone-900">
        <header className="border-b border-stone-200 bg-white/90 backdrop-blur sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-2xl md:text-3xl tracking-[0.3em] uppercase font-serif">Mr Taka</div>
              <div className="text-xs tracking-[0.25em] uppercase text-stone-500 mt-1">Modern Dining Experience</div>
            </div>
            <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
              {nav.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-stone-600 transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <a
              href="#reservations"
              className="rounded-full border border-stone-900 px-5 py-2 text-xs uppercase tracking-[0.2em] hover:bg-stone-900 hover:text-white transition-colors"
            >
              Book Table
            </a>
          </div>
        </header>
  
        <section id="home" className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-stone-500 mb-4">Inspired by fine dining elegance</div>
              <h1 className="font-serif text-5xl md:text-7xl leading-tight">A refined menu, a warm room, and unforgettable flavor.</h1>
              <p className="mt-6 text-lg text-stone-600 max-w-xl leading-8">
                Mr Taka brings together elevated Japanese-inspired cuisine, thoughtful plating, and a calm modern atmosphere for intimate dinners, celebrations, and memorable nights out.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#menu" className="rounded-full bg-stone-900 text-white px-6 py-3 text-sm uppercase tracking-[0.2em] hover:opacity-90">
                  View Menu
                </a>
                <a href="#about" className="rounded-full border border-stone-300 px-6 py-3 text-sm uppercase tracking-[0.2em] hover:border-stone-900">
                  Learn More
                </a>
              </div>
            </div>
  
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center h-72 md:h-[26rem] shadow-xl" />
              <div className="space-y-4 pt-10">
                <div className="rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center h-36 md:h-48 shadow-xl" />
                <div className="rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center h-32 md:h-40 shadow-xl" />
              </div>
            </div>
          </div>
        </section>
  
        <section id="menu" className="mx-auto max-w-5xl px-6 py-20">
          <div className="text-center mb-14">
            <div className="text-xs uppercase tracking-[0.35em] text-stone-500">Menu</div>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Chef&apos;s Seasonal Experience</h2>
            <p className="mt-4 text-stone-600 max-w-2xl mx-auto leading-8">
              A polished menu section styled after the elegant structure you liked, adapted into a unique brand identity for Mr Taka.
            </p>
          </div>
  
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 md:p-12 shadow-sm">
            <div className="text-center border-b border-stone-200 pb-8 mb-8">
              <div className="font-serif text-3xl">Tasting Menu</div>
              <div className="text-stone-500 mt-2">$95 per person</div>
            </div>
  
            <div className="space-y-10">
              {tastingMenu.map((section) => (
                <div key={section.course}>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-5 text-center">{section.course}</h3>
                  <div className="space-y-5">
                    {section.items.map((item) => (
                      <div key={item.name} className="text-center">
                        <div className="font-serif text-2xl">{item.name}</div>
                        <div className="text-stone-600 mt-1">{item.description}</div>
                        <div className="mt-2 text-sm uppercase tracking-[0.25em]">{item.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
  
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              ["Starters", aLaCarte.starters],
              ["Mains", aLaCarte.mains],
              ["Desserts", aLaCarte.desserts],
            ].map(([title, items]) => (
              <div key={title} className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
                <h3 className="font-serif text-3xl mb-6">{title}</h3>
                <div className="space-y-6">
                  {items.map(([name, description, price]) => (
                    <div key={name}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="font-medium text-lg">{name}</div>
                        <div className="text-sm uppercase tracking-[0.15em] whitespace-nowrap">{price}</div>
                      </div>
                      <div className="text-stone-600 mt-1">{description}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
  
        <section id="about" className="bg-[#e6ede8] py-20">
          <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center h-96 shadow-xl" />
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-stone-500 mb-4">About Mr Taka</div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">Elegant dining designed for comfort and celebration.</h2>
              <p className="mt-6 text-stone-600 leading-8">
                Inspired by modern hospitality and timeless menu presentation, Mr Taka is positioned as a premium restaurant brand with a strong visual identity, clean typography, and a focused storytelling approach.
              </p>
              <p className="mt-4 text-stone-600 leading-8">
                This version can easily be expanded with your real logo, menu items, reservations link, chef story, gallery, hours, contact details, and online ordering.
              </p>
            </div>
          </div>
        </section>
  
        <section id="private-dining" className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-[2rem] bg-stone-900 text-white p-10 md:p-14 grid md:grid-cols-2 gap-10 items-center shadow-xl">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-stone-400 mb-4">Private Dining</div>
              <h2 className="font-serif text-4xl">Host intimate dinners and special events at Mr Taka.</h2>
            </div>
            <div className="text-stone-300 leading-8">
              Offer custom tasting menus, business dinners, birthdays, and private celebrations in a warm, upscale setting. Add inquiry forms, capacity details, and event packages here.
            </div>
          </div>
        </section>
  
        <section id="reservations" className="mx-auto max-w-4xl px-6 pb-24">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.35em] text-stone-500">Reservations</div>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Reserve Your Table</h2>
          </div>
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 md:p-10 shadow-sm grid md:grid-cols-2 gap-6">
            <input className="rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-stone-900" placeholder="Full Name" />
            <input className="rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-stone-900" placeholder="Email Address" />
            <input className="rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-stone-900" placeholder="Date" />
            <input className="rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-stone-900" placeholder="Time" />
            <input className="rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-stone-900 md:col-span-2" placeholder="Number of Guests" />
            <button className="md:col-span-2 rounded-2xl bg-stone-900 text-white py-4 uppercase tracking-[0.2em] hover:opacity-90">
              Request Reservation
            </button>
          </div>
        </section>
  
        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-600">
            <div>© 2026 Mr Taka. All rights reserved.</div>
            <div className="flex gap-6 uppercase tracking-[0.2em] text-xs">
              <a href="#menu">Menu</a>
              <a href="#about">About</a>
              <a href="#reservations">Reservations</a>
            </div>
          </div>
        </footer>
      </div>
    );
  }
  