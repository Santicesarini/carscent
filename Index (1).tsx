import { useState, useRef } from "react";
import fotoEnAuto from "@/assets/foto_en_auto.webp";
import fotoProducto4 from "@/assets/foto_producto_4.webp";
import fotoProducto5 from "@/assets/foto_producto_5.webp";
import fotoProducto6 from "@/assets/foto_producto_6.webp";
import fotoProducto7 from "@/assets/foto_producto_7.webp";
import ProductIllustration from "@/components/ProductIllustration";

type CartItem = { name: string; price: number; qty: number };

const Logo = ({ size = 28, color = "#3A7D44" }: { size?: number; color?: string }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 28 34" fill="none">
    <path d="M14 1C11 7.5 9.5 12 11.5 16.5C9.5 14 9 11 10 8C8 11.5 7 16 8.5 20.5C7.5 18.5 7 16.5 7 14.5C6.5 16 6.5 18 7 20C7 25.5 10.5 29.5 15 29.5C13 27.5 12 25 12.5 22.5C13.5 25 15.5 26.5 17 25.5C19.5 24 20 20.5 18.5 17.5C19.5 19.5 19 22 17.5 23C19.5 20.5 19.5 16.5 17 13C18 15.5 18 18.5 16.5 20C17 16 16 10 14 1Z" fill={color} />
    <path d="M14 1C11.5 7 10.5 12.5 12.5 17C11 14.5 10.5 11.5 11.5 8.5C9.5 12 8.5 16.5 10 21C9 19 8.5 17 8.5 15C8 16.5 7.8 18.2 8 20C8 25.5 11.5 29.5 16 29.5C13.8 28 12.8 25.5 13.2 23C14.2 25 16 26.5 17.5 25.8C20 24.5 20.5 21 19 18C20 20 19.5 22.5 18 23.5C20 21 20 17 17.5 13.5C18.5 16 18.5 19 17 20.5C17.5 16.5 16.5 10.5 14 1Z" fill={color} opacity="0.5" />
    <ellipse cx="14.5" cy="31.5" rx="5.5" ry="2" fill={color} opacity="0.2" />
  </svg>
);

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [curSlide, setCurSlide] = useState(0);
  const [toast, setToast] = useState("");
  const touchStartX = useRef(0);

  const slides = [
    { img: fotoEnAuto, caption: "Instalado en la rejilla del auto" },
    { img: fotoProducto5, caption: "Diseño y mecanismo magnético" },
    { img: fotoProducto6, caption: "Diseño Premium · Cierre Imantado" },
    { img: fotoProducto7, caption: "8cm × 4.2cm · Madera natural" },
    { img: fotoProducto4, caption: "Componentes incluidos" },
  ];
  const totalSlides = slides.length;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const addToCart = (name: string, price: number) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.name === name);
      if (ex) return prev.map((i) => (i.name === name ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { name, price, qty: 1 }];
    });
    showToast("✓ " + name + " agregado");
    setCartOpen(true);
  };

  const removeFromCart = (name: string) => setCart((prev) => prev.filter((i) => i.name !== name));
  const changeQty = (name: string, d: number) => {
    setCart((prev) => {
      const item = prev.find((i) => i.name === name);
      if (!item) return prev;
      if (item.qty + d <= 0) return prev.filter((i) => i.name !== name);
      return prev.map((i) => (i.name === name ? { ...i, qty: i.qty + d } : i));
    });
  };

  const cartQty = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const goSlide = (n: number) => setCurSlide(((n % totalSlides) + totalSlides) % totalSlides);

  return (
    <div className="font-body overflow-x-hidden">
      {/* CART OVERLAY */}
      {cartOpen && <div className="fixed inset-0 bg-foreground/45 z-[900]" onClick={() => setCartOpen(false)} />}
      <div className={`fixed top-0 right-0 w-[420px] max-w-full h-screen bg-card z-[901] flex flex-col transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-heading text-xl">Tu carrito</h2>
          <button onClick={() => setCartOpen(false)} className="text-muted-foreground hover:text-foreground">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-7 py-5">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <div className="text-4xl mb-4 opacity-40">🛒</div>
              <p>Tu carrito está vacío.<br />¡Agregá un producto!</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.name} className="flex gap-4 py-4 border-b border-border items-center">
                <div className="w-12 h-16 bg-cs-bg2 flex items-center justify-center flex-shrink-0 rounded-sm overflow-hidden p-1">
                  <ProductIllustration width={40} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-sm text-muted-foreground">${item.price.toLocaleString("es-AR")}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <button onClick={() => changeQty(item.name, -1)} className="w-6 h-6 border border-border flex items-center justify-center text-sm hover:bg-cs-bg2">−</button>
                    <span className="text-sm font-medium min-w-[16px] text-center">{item.qty}</span>
                    <button onClick={() => changeQty(item.name, 1)} className="w-6 h-6 border border-border flex items-center justify-center text-sm hover:bg-cs-bg2">+</button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.name)} className="text-sm text-muted-foreground hover:text-destructive">✕</button>
              </div>
            ))
          )}
        </div>
        <div className="p-7 border-t border-border">
          <div className="flex justify-between items-baseline mb-5">
            <span className="text-xs tracking-widest uppercase text-muted-foreground">Total</span>
            <span className="font-heading text-3xl">${cartTotal.toLocaleString("es-AR")}</span>
          </div>
          <button className="block w-full bg-green text-primary-foreground py-4 text-xs tracking-widest uppercase hover:bg-green-light transition-colors">
            Finalizar pedido →
          </button>
        </div>
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-14 py-4 flex items-center justify-between bg-background/93 backdrop-blur-md border-b border-border">
        <a href="#" className="flex items-center gap-2 no-underline text-primary">
          <Logo />
          <span className="font-heading text-xl text-foreground">Car<span style={{ color: "#3A7D44" }}>Scent</span></span>
        </a>
        <ul className="hidden md:flex gap-10 list-none">
          {["Producto", "Fotos", "Fragancias", "Contacto"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground no-underline transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button onClick={() => setCartOpen(true)} className="border border-border px-4 py-2 text-xs tracking-wide flex items-center gap-2 hover:bg-card transition-colors relative">
          🛒 Carrito
          {cartQty > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-[18px] h-[18px] text-[10px] flex items-center justify-center">
              {cartQty}
            </span>
          )}
        </button>
      </nav>

      {/* HERO */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-[55fr_45fr] pt-[72px]">
        <div className="flex flex-col justify-center px-8 md:px-16 py-16">
          <div className="text-xs tracking-[.22em] uppercase text-primary font-medium mb-6 flex items-center gap-3">
            <span className="w-7 h-px bg-primary inline-block" />
            Diseño Premium · Buenos Aires
          </div>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.1] mb-6">
            Tu auto merece<br />un <em className="italic text-wood-mid">aroma</em><br />extraordinario
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground max-w-[400px] mb-10 font-light">
            Aromatizadores de madera artesanal con cierre magnético, diseñados para elevar cada trayecto en una experiencia de confort y distinción.
          </p>
          <div className="flex gap-4 items-center flex-wrap">
            <a href="#producto" className="bg-foreground text-background px-8 py-3 text-xs tracking-widest uppercase no-underline hover:bg-wood-dark transition-colors">
              Ver productos
            </a>
            <a href="#fotos" className="text-foreground text-sm tracking-wide no-underline border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors">
              Ver fotos →
            </a>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[hsl(31,25%,80%)] via-[hsl(31,30%,72%)] to-[hsl(30,28%,65%)] relative overflow-hidden flex items-center justify-center min-h-[65vw] md:min-h-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_35%,rgba(255,255,255,0.18)_0%,transparent_65%)]" />
          <div className="flex flex-col items-center gap-6 animate-float-y z-10">
            <ProductIllustration width={320} variant="angled" />
            <div className="bg-card/78 backdrop-blur-md border border-card/50 px-4 py-2 text-xs font-medium tracking-widest uppercase text-wood-dark">
              Madera · Cierre Magnético
            </div>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="bg-foreground py-4 px-8 md:px-16 flex items-center justify-center gap-6 md:gap-12 flex-wrap">
        {["Madera de calidad", "Cierre magnético", "2 fragancias incluidas", "Packaging premium", "Exclusivo UdeSA"].map((t) => (
          <div key={t} className="text-xs tracking-widest uppercase text-card/55 flex items-center gap-2">
            <span className="w-[3px] h-[3px] bg-cs-accent rounded-full" />
            {t}
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <section className="py-24 px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center max-w-[1180px] mx-auto" id="nosotros">
        <div>
          <div className="text-xs tracking-[.22em] uppercase text-primary font-medium mb-3">Sobre CarScent</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal leading-tight mb-5">
            Confort y <em className="italic text-wood-mid">elegancia</em><br />en cada trayecto
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground mb-3 font-light">
            CarScent nació para eliminar los olores de encierro y humedad del interior del vehículo, aportando diseño y distinción que ningún otro producto ofrece.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground mb-3 font-light">
            Cada aromatizador se instala fácilmente en la ventilación del auto gracias a su pinza magnética. Su forma de madera natural suma carácter al interior.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground font-light">
            A diferencia de otras opciones, contamos con atención inmediata y packaging de caja premium.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[hsl(31,22%,73%)] to-[hsl(30,25%,62%)] aspect-[4/5] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(255,255,255,0.13),transparent_65%)]" />
          <ProductIllustration width={260} variant="single" className="z-10" />
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-foreground overflow-hidden" id="fotos">
        <div className="text-center px-8 md:px-16 pb-12">
          <div className="text-xs tracking-[.22em] uppercase text-cs-accent font-medium mb-3">Galería</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal text-card mt-1">
            El producto en <em className="italic text-cs-accent">detalle</em>
          </h2>
        </div>
        <div className="relative">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
            style={{ transform: `translateX(-${curSlide * 100}%)` }}
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 40) goSlide(curSlide + (dx < 0 ? 1 : -1));
            }}
          >
            {slides.map((s, i) => (
              <div key={i} className="min-w-full h-[320px] md:h-[520px] relative flex-shrink-0 bg-foreground flex items-center justify-center">
                <img src={s.img} alt={s.caption} className="max-w-full max-h-full object-contain" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent pointer-events-none" />
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-card text-center text-xs tracking-widest uppercase opacity-85">
                  {s.caption}
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => goSlide(curSlide - 1)} className="hidden md:flex absolute top-1/2 left-8 -translate-y-1/2 bg-card/10 border border-card/25 text-card w-12 h-12 items-center justify-center text-lg backdrop-blur-md hover:bg-card/20 z-10">←</button>
          <button onClick={() => goSlide(curSlide + 1)} className="hidden md:flex absolute top-1/2 right-8 -translate-y-1/2 bg-card/10 border border-card/25 text-card w-12 h-12 items-center justify-center text-lg backdrop-blur-md hover:bg-card/20 z-10">→</button>
          <div className="flex justify-center gap-2 pt-6">
            {slides.map((_, i) => (
              <button key={i} onClick={() => goSlide(i)} className={`h-[6px] rounded-full transition-all ${i === curSlide ? "w-5 bg-cs-accent" : "w-[6px] bg-card/30"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-foreground py-20 px-8 md:px-16 border-t border-card/5">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[.22em] uppercase text-cs-accent font-medium mb-3">¿Por qué CarScent?</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal text-card mt-1">
            Lo que nos hace <em className="italic text-cs-accent">diferentes</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px max-w-[1100px] mx-auto bg-card/5">
          {[
            { icon: "🌿", title: "Madera natural", desc: "Diseño minimalista que combina seriedad y belleza, funcionando como aromatizante y pieza decorativa a la vez." },
            { icon: "⚡", title: "Atención al instante", desc: "Respuesta y entrega en el día. Nos encontrás en la facultad, sin esperas ni intermediarios." },
            { icon: "📦", title: "Packaging premium", desc: "Caja de presentación con identidad de marca. Una experiencia de unboxing real, no bolsas de plástico." },
            { icon: "🎓", title: "Descuento UdeSA", desc: "Beneficios exclusivos para alumnos y profesores de la Universidad de San Andrés." },
          ].map((f) => (
            <div key={f.title} className="bg-foreground p-10 hover:bg-foreground/80 transition-colors">
              <div className="w-[42px] h-[42px] border border-card/10 flex items-center justify-center mb-5 text-lg">{f.icon}</div>
              <h3 className="font-heading text-lg text-card mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed text-card/45">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 px-8 md:px-16 max-w-[1180px] mx-auto" id="producto">
        <div className="mb-10">
          <div className="text-xs tracking-[.22em] uppercase text-primary font-medium mb-3">Nuestros productos</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal">
            Elegí tu <em className="italic text-wood-mid">opción</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Unidad */}
          <div className="bg-card border border-border grid grid-cols-1 sm:grid-cols-2 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-br from-[hsl(31,22%,77%)] to-[hsl(30,22%,67%)] flex items-center justify-center p-8 min-h-[280px]">
              <ProductIllustration width={200} variant="single" />
            </div>
            <div className="p-7 flex flex-col justify-between">
              <div>
                <div className="text-[11px] tracking-widest uppercase text-primary font-medium mb-2">Unidad</div>
                <h3 className="font-heading text-2xl mb-2 leading-tight">Car Diffuser Clip</h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-4 font-light">
                  Aromatizador de madera con cierre magnético. Se instala en la rejilla de ventilación del auto. Incluye 2 fragancias a elección.
                </p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-base text-muted-foreground">$</span>
                  <span className="font-heading text-3xl">14.000</span>
                </div>
                <button onClick={() => addToCart("Car Diffuser Clip", 14000)} className="block w-full bg-foreground text-card text-center py-3 text-xs tracking-widest uppercase hover:bg-primary transition-colors">
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>

          {/* Pack x2 */}
          <div className="bg-card border border-border grid grid-cols-1 sm:grid-cols-2 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-br from-[hsl(30,20%,72%)] to-[hsl(29,22%,62%)] flex items-center justify-center p-2 min-h-[280px]">
              <ProductIllustration width={380} variant="duo" />
            </div>
            <div className="p-7 flex flex-col justify-between">
              <div>
                <div className="text-[11px] tracking-widest uppercase text-primary font-medium mb-2">Pack x2 · Ahorrá</div>
                <h3 className="font-heading text-2xl mb-2 leading-tight">Duo CarScent</h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-4 font-light">
                  Dos aromatizadores de madera. Ideal para los dos lados de la ventilación o para compartir. Cada uno incluye 2 fragancias.
                </p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-base text-muted-foreground">$</span>
                  <span className="font-heading text-3xl">22.000</span>
                </div>
                <button onClick={() => addToCart("Duo CarScent", 22000)} className="block w-full bg-foreground text-card text-center py-3 text-xs tracking-widest uppercase hover:bg-primary transition-colors">
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENTS */}
      <section className="bg-cs-bg2 py-20 px-8 md:px-16" id="fragancias">
        <div className="max-w-[860px] mx-auto text-center">
          <div className="text-xs tracking-[.22em] uppercase text-primary font-medium mb-3">Fragancias</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal mt-1 mb-3">
            Elegí tu <em className="italic text-wood-mid">aroma</em>
          </h2>
          <p className="text-base text-muted-foreground max-w-[440px] mx-auto mb-10 leading-relaxed font-light">
            Cada unidad incluye dos fragancias. Elegí entre estas opciones naturales y duraderas.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[640px] mx-auto">
            {[
              { name: "Vainilla", desc: "Cálida y envolvente. El clásico reconfortante.", gradient: "radial-gradient(circle at 35% 35%,#FFF3C4,#E8C84A)" },
              { name: "Coco", desc: "Fresco y tropical. Ideal para días cálidos.", gradient: "radial-gradient(circle at 35% 35%,#D4F0E4,#3DAA7A)" },
              { name: "Limón", desc: "Cítrico fresco. Energizante y limpio.", gradient: "radial-gradient(circle at 35% 35%,#FFFBD0,#E8C940)" },
            ].map((s) => (
              <div key={s.name} className="bg-card border border-border p-7 text-center hover:-translate-y-1 hover:shadow-lg transition-all">
                <div className="w-[52px] h-[52px] rounded-full mx-auto mb-4" style={{ background: s.gradient }} />
                <div className="font-heading text-lg mb-1">{s.name}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEGMENT */}
      <section className="py-24 px-8 md:px-16 max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <div className="text-xs tracking-[.22em] uppercase text-primary font-medium mb-3">¿Para quién?</div>
          <h2 className="font-heading text-3xl md:text-5xl font-normal leading-tight mb-5">
            Para quienes cuidan<br />y <em className="italic text-wood-mid">disfrutan</em> su auto
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground mb-3 font-light">
            CarScent está pensado para conductores que valoran el detalle y el confort dentro de su vehículo. Personas que entienden que el interior del auto es un espacio propio.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground mb-6 font-light">
            Con un diseño que combina funcionalidad y estética, es el accesorio que suma carácter y buen gusto a cualquier auto.
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-card border border-border p-5 text-center">
              <span className="font-heading text-3xl block">2</span>
              <span className="text-[11px] tracking-widest uppercase text-muted-foreground mt-1 block">Fragancias incluidas</span>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[hsl(31,22%,73%)] to-[hsl(30,22%,58%)] p-12 flex items-center justify-center aspect-[4/3]">
          <ProductIllustration width={280} variant="duo" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 px-8 md:px-16 text-center" id="contacto">
        <h2 className="font-heading text-3xl md:text-5xl font-normal text-primary-foreground mb-4 leading-tight">
          ¿Listo para transformar<br />tu <em className="italic">experiencia al volante?</em>
        </h2>
        <p className="text-base text-primary-foreground/75 max-w-[480px] mx-auto mb-9 leading-relaxed font-light">
          Encontranos en la Universidad de San Andrés o escribinos. Entrega inmediata, sin esperas.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="https://wa.me/5491100000000?text=Hola!%20Quiero%20pedir%20un%20CarScent" target="_blank" rel="noopener noreferrer" className="bg-card text-primary px-8 py-3 text-xs tracking-widest uppercase no-underline hover:opacity-90 transition-opacity">
            Pedir por WhatsApp
          </a>
          <a href="https://instagram.com/carscent.ar" target="_blank" rel="noopener noreferrer" className="border border-primary-foreground/45 text-primary-foreground px-8 py-3 text-xs tracking-widest uppercase no-underline inline-flex items-center gap-2 hover:border-primary-foreground transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>
            @carscent.ar
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground py-10 px-8 md:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <a href="#" className="flex items-center gap-2 no-underline text-cs-accent">
          <Logo size={20} color="#3A7D44" />
          <span className="font-heading text-lg text-card">Car<span style={{ color: "#3A7D44" }}>Scent</span></span>
        </a>
        <p className="text-xs text-card/35">© 2025 CarScent · Universidad de San Andrés · Fundamentos de Administración</p>
        <div className="flex gap-7">
          {["Producto", "Fotos", "Fragancias", "Contacto"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-xs tracking-widest uppercase text-card/40 no-underline hover:text-card transition-colors">
              {l}
            </a>
          ))}
        </div>
      </footer>

      {/* TOAST */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-foreground text-card px-5 py-3 text-sm tracking-wide whitespace-nowrap border-l-[3px] border-primary z-[2000] transition-all ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        {toast}
      </div>
    </div>
  );
};

export default Index;
