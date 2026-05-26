"use client";

import React, { useState, useEffect } from 'react';

// Product Data Array
const products = [
  { id: 1, title: "Indigo Dream Sari", price: "₹12,499", guild: "Chanderi Weaver's Guild", artisan: "Kamala Devi", rating: "4.9", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80", badge: { text: "Limited Edition", color: "bg-[#FCEBAE] text-[#8F6A15]" }, avatar: "https://i.pravatar.cc/150?img=47", category: "Weaves", description: "Handwoven using traditional Chanderi techniques, this sari features intricate zari borders and a feather-light drape perfect for festive occasions." },
  { id: 2, title: "Earthen Flow Jug", price: "₹1,850", guild: "Kutch Pottery Collective", artisan: "Ravi Kumbhar", rating: "4.8", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=80", badge: { text: "Best Seller", color: "bg-[#AF5B4D] text-white" }, avatar: "https://i.pravatar.cc/150?img=11", category: "Pottery", description: "Crafted from locally sourced Kutch clay, this glazed jug maintains water temperature naturally and features a modern, minimalist two-tone design." },
  { id: 3, title: "Channapatna Wooden Toy Train", price: "₹1,250", guild: "Channapatna Craft Park", artisan: "Ramesh Gowda", rating: "4.8", image: "https://media.istockphoto.com/id/176105075/photo/toy-train.webp?a=1&b=1&s=612x612&w=0&k=20&c=IpXVxVjcVZ6z_VdHOnkj2yhNzDh4mh8DIV-ovazB2MI=", badge: { text: "Eco Friendly", color: "bg-[#F1F7FD] text-[#407BBA]" }, avatar: "https://i.pravatar.cc/150?img=18", category: "Woodwork", description: "Made from soft ivory wood and coated with non-toxic vegetable dyes, this traditional pull-toy is safe for children and beautifully crafted." },
  { id: 4, title: "Terracotta Bankura Horse", price: "₹2,100", guild: "Bankura Pottery Guild", artisan: "Anupam Pal", rating: "4.7", image: "https://images.unsplash.com/photo-1641741689528-e31bacf15d89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VGVycmFjb3R0YSUyMEJhbmt1cmElMjBIb3JzZXxlbnwwfHwwfHx8MA%3D%3D", badge: { text: "GI Certified", color: "bg-[#AF5B4D] text-white" }, avatar: "https://i.pravatar.cc/150?img=53", category: "Pottery", description: "A symbol of Indian folk art, this GI-certified terracotta horse from Panchmura village stands tall with its distinctive elongated neck and hollow body." },
  { id: 5, title: "Kalamkari Wall Tapestry", price: "₹3,450", guild: "Andhra Craft Collective", artisan: "L. Narayana", rating: "4.9", image: "https://media.istockphoto.com/id/182854266/photo/old-tapestry.webp?a=1&b=1&s=612x612&w=0&k=20&c=qo0OBc3VCJOjCrxqdMk8ZWLL-sZSRoVNbJ0i5xyhPzs=", badge: { text: "Best Seller", color: "bg-[#AF5B4D] text-white" }, avatar: "https://i.pravatar.cc/150?img=60", category: "Weaves", description: "Hand-painted using a tamarind pen and natural dyes, this tapestry depicts ancient folklore motifs native to Sri Kalahasti." },
  { id: 6, title: "Handwoven Pashmina Shawl", price: "₹15,999", guild: "Kashmir Weavers", artisan: "Tariq Ahmad", rating: "5.0", image: "https://plus.unsplash.com/premium_photo-1677014828997-ca295ceac0c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8SGFuZHdvdmVuJTIwUGFzaG1pbmElMjBTaGF3bHxlbnwwfHwwfHx8MA%3D%3D", badge: { text: "Limited Edition", color: "bg-[#FCEBAE] text-[#8F6A15]" }, avatar: "https://i.pravatar.cc/150?img=12", category: "Embroidery", description: "Spun from the finest Changthangi goat wool, this incredibly warm and lightweight shawl features delicate, hand-embroidered Sozni needlework." },
  { id: 7, title: "Brass Dhokra Turtle", price: "₹1,250", guild: "Bastar Metal Works", artisan: "Madan Ghadwa", rating: "4.8", image: "https://media.istockphoto.com/id/2170557206/photo/turtle-figurine-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=GsGOiM9_EqhSMbA54E1MbzUZUHj7OUDTt39l9TFbwaA=", badge: null, avatar: "https://i.pravatar.cc/150?img=15", category: "Jewellery", description: "Created using the ancient lost-wax casting technique, this tribal brass artefact serves as a beautiful decorative bowl and a symbol of longevity." },
  { id: 8, title: "Bamboo Cane Basket", price: "₹850", guild: "Assam Weavers Coop", artisan: "Monita Boro", rating: "4.6", image: "https://images.unsplash.com/photo-1675081632939-5294f776dd75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEJhbWJvbyUyMENhbmUlMjBCYXNrZXR8ZW58MHx8MHx8fDA%3D", badge: null, avatar: "https://i.pravatar.cc/150?img=44", category: "Woodwork", description: "Woven by skilled female artisans in Assam, this sturdy and lightweight cane basket is perfect for storage, laundry, or as a rustic planter." },
  { id: 9, title: "Blue Pottery Plate", price: "₹1,400", guild: "Jaipur Ceramics", artisan: "Ram Singh", rating: "4.9", image: "https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Qmx1ZSUyMFBvdHRlcnklMjBQbGF0ZXxlbnwwfHwwfHx8MA%3D%3D", badge: { text: "GI Certified", color: "bg-[#AF5B4D] text-white" }, avatar: "https://i.pravatar.cc/150?img=59", category: "Pottery", description: "Made from a unique dough of quartz stone powder, powdered glass, and multani mitti, this vibrant Jaipur blue pottery plate is a striking wall decor piece." },
  { id: 10, title: "Madhubani Painted Dupatta", price: "₹2,800", guild: "Mithila Art Form", artisan: "Sita Devi", rating: "4.8", image: "https://media.istockphoto.com/id/2243555072/photo/handmade-indian-silk-sari-saree-with-golden-details-woman-wear-on-festival-ceremony-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=4xjBDq5V4mOiUxLHKBkiyYLY0miePOQOZsfcgRKZM2U=", badge: { text: "Trending", color: "bg-[#FCEBAE] text-[#8F6A15]" }, avatar: "https://i.pravatar.cc/150?img=25", category: "Embroidery", description: "A pure silk dupatta hand-painted with intricate geometrical patterns and nature-inspired motifs, characteristic of the ancient Mithila art tradition." },
  { id: 11, title: "Block Print Cotton Quilt", price: "₹4,500", guild: "Sanganer Printers", artisan: "Abdul Khatri", rating: "4.9", image: "https://plus.unsplash.com/premium_photo-1769339045570-7c7e281e20d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEJsb2NrJTIwUHJpbnQlMjBDb3R0b24lMjBRdWlsdHxlbnwwfHwwfHx8MA%3D%3D", badge: { text: "Best Seller", color: "bg-[#AF5B4D] text-white" }, avatar: "https://i.pravatar.cc/150?img=13", category: "Weaves", description: "A hand-stamped Sanganeri block print Jaipuri Razai (quilt). Stuffed with finely combed cotton, making it incredibly soft, breathable, and warm." },
  { id: 12, title: "Pattachitra Art Canvas", price: "₹6,200", guild: "Odisha Heritage Arts", artisan: "Sudarsan Das", rating: "5.0", image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=500&q=80", badge: { text: "Limited Edition", color: "bg-[#FCEBAE] text-[#8F6A15]" }, avatar: "https://i.pravatar.cc/150?img=33", category: "Pottery", description: "A scroll painting originating from Odisha, depicting mythological narratives. Created using natural stone colors on a specially treated cloth canvas." }
];

// Configuration for Filter Pills
const pillFilters = [
  { id: 'GI Certified', label: 'GI Certified', icon: 'verified', activeClasses: 'bg-[#b24d42] text-white' },
  { id: 'Bulk B2B', label: 'Bulk B2B', icon: 'package_2', activeClasses: 'bg-[#cbe8f6] text-[#336a86]' },
  { id: 'Women-Led', label: 'Women-Led', icon: 'female', activeClasses: 'bg-[#dcd0c4] text-[#5e514d]' },
  { id: 'Eco Friendly', label: 'Eco Friendly', icon: 'eco', activeClasses: 'bg-[#dcd0c4] text-[#5e514d]' }
];

// Configuration for Categories
const categoryFilters = [
  { icon: 'skillet', label: 'Pottery' },
  { icon: 'texture', label: 'Weaves' },
  { icon: 'diamond', label: 'Jewellery' },
  { icon: 'forest', label: 'Woodwork' },
  { icon: 'styler', label: 'Embroidery' }
];

type ProductType = typeof products[0];

export default function BazaarPage() {
  // Filters & Search State
  const [activePills, setActivePills] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal & E-commerce State
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [wishlist, setWishlist] = useState<number[]>([]); 
  const [cart, setCart] = useState<ProductType[]>([]);
  
  // Slide-out Drawer States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  // --- HANDLERS ---
  const togglePill = (pillId: string) => {
    setActivePills(prev => prev.includes(pillId) ? prev.filter(p => p !== pillId) : [...prev, pillId]);
  };

  const toggleCategory = (categoryLabel: string) => {
    setActiveCategory(prev => prev === categoryLabel ? null : categoryLabel);
  };

  const toggleWishlist = (productId: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); 
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId] 
    );
  };

  const handleAddToCart = (product: ProductType, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart(prev => [...prev, product]);
    
    // Visual feedback for Add to Cart button
    setIsAddedToCart(true);
    setTimeout(() => { setIsAddedToCart(false); }, 2000);
  };

  const removeFromCart = (indexToRemove: number) => {
    setCart(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  // Reset cart button state when a new product is selected
  useEffect(() => { setIsAddedToCart(false); }, [selectedProduct]);

  // Derived Data
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  const cartTotal = cart.reduce((total, item) => {
    // Convert string like "₹12,499" to integer 12499
    const numPrice = parseInt(item.price.replace(/[^0-9]/g, ''));
    return total + (isNaN(numPrice) ? 0 : numPrice);
  }, 0);

  // --- FILTERING LOGIC ---
  const filteredProducts = products.filter(item => {
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && !item.guild.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (activeCategory && item.category !== activeCategory) return false;
    if (activePills.length > 0) {
      const hasMatchingBadge = activePills.some(activeFilter => item.badge?.text === activeFilter);
      const checkingGIorEco = activePills.includes('GI Certified') || activePills.includes('Eco Friendly');
      if (checkingGIorEco && !hasMatchingBadge) return false;
    }
    return true;
  });

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 pb-24 relative overflow-hidden">
      
      {/* -------------------- HEADER -------------------- */}
      <header className="flex justify-between items-center py-4 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm border border-[#e8dcd0]">
            <img src="https://images.unsplash.com/photo-1605369572399-05d8d64a0f6e?w=100&h=100&fit=crop" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-semibold text-lg text-[#9b3a32]">Saheli Crafts</span>
        </div>
        
        {/* Header Action Buttons */}
        <div className="flex items-center gap-2 text-[#9b3a32]">
          
          {/* Wishlist Button */}
          <button onClick={() => setIsWishlistOpen(true)} className="relative p-2 hover:bg-[#9b3a32]/10 rounded-full transition-colors cursor-pointer">
            <span className="material-symbols-outlined">favorite</span>
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 bg-[#b24d42] text-white text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button onClick={() => setIsCartOpen(true)} className="relative p-2 hover:bg-[#9b3a32]/10 rounded-full transition-colors cursor-pointer">
            <span className="material-symbols-outlined">shopping_bag</span>
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-[#b24d42] text-white text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold shadow-sm">
                {cart.length}
              </span>
            )}
          </button>
          
          {/* Notifications */}
          <button className="p-2 hover:bg-[#9b3a32]/10 rounded-full transition-colors hidden sm:block">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* -------------------- MAIN PAGE CONTENT -------------------- */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 mt-2">
        {/* Search Bar */}
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-[#a39794]">search</span>
          <input 
            type="text" 
            placeholder="Search the Bazaar..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f3ebe4] rounded-full py-4 pl-14 pr-6 outline-none text-[#5e514d] placeholder:text-[#a39794] border border-transparent focus:border-[#dec0bc] transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 mt-5 overflow-x-auto hide-scrollbar pb-2">
          {pillFilters.map((pill) => (
            <button key={pill.id} onClick={() => togglePill(pill.id)} className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium flex-shrink-0 transition-all duration-200 hover:scale-105 ${activePills.includes(pill.id) ? pill.activeClasses : 'bg-[#e8e2dc] text-[#786c69]'}`}>
              <span className="material-symbols-outlined text-[18px]" style={activePills.includes(pill.id) ? { fontVariationSettings: "'FILL' 1" } : {}}>{pill.icon}</span>
              {pill.label}
            </button>
          ))}
        </div>

        {/* Categories */}
        <section className="mt-10">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xl font-semibold text-[#3d3330]">Categories</h2>
            <button onClick={() => {setActiveCategory(null); setActivePills([]); setSearchQuery("");}} className="text-[#b24d42] text-sm font-medium hover:underline">Clear All</button>
          </div>
          <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
            {categoryFilters.map((cat) => (
              <div key={cat.label} onClick={() => toggleCategory(cat.label)} className="flex flex-col items-center gap-3 cursor-pointer group flex-shrink-0 min-w-[70px]">
                <div className={`w-16 h-16 rounded-[22px] flex items-center justify-center transition-all duration-200 border ${activeCategory === cat.label ? 'bg-[#ebdfd6] text-[#9b3a32] border-[#b24d42] shadow-sm' : 'bg-[#f3ebe4] text-[#b24d42] border-[#e8dcd0] group-hover:bg-[#ebdfd6]'}`}>
                  <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                </div>
                <span className={`text-[13px] transition-colors ${activeCategory === cat.label ? 'font-bold text-[#9b3a32]' : 'font-medium text-[#5e514d]'}`}>{cat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <h2 className="text-xl font-semibold text-[#4A4238] mb-6 mt-8">{activeCategory ? `${activeCategory} Picks` : "Exhibition Picks"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div key={item.id} onClick={() => setSelectedProduct(item)} className="bg-[#FCFAFC] rounded-[20px] overflow-hidden flex flex-col border border-[#F2EFEA] shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1">
                <div className="relative h-56 bg-gray-100">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  {item.badge && <div className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold tracking-wide rounded-full ${item.badge.color}`}>{item.badge.text}</div>}
                  <button onClick={(e) => toggleWishlist(item.id, e)} className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm hover:bg-white transition-colors z-10">
                    <svg className={`w-4 h-4 transition-colors ${wishlist.includes(item.id) ? 'text-[#AF5B4D]' : 'text-[#8B847A]'}`} fill={wishlist.includes(item.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow bg-white">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[#332F2A] font-semibold text-[15px]">{item.title}</h3>
                    <span className="text-[#AF5B4D] font-medium">{item.price}</span>
                  </div>
                  <p className="text-[#8B847A] text-[13px] mb-5">{item.guild}</p>
                  <div className="border-t border-[#F2EFEA] pt-4 mt-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <img src={item.avatar} alt={item.artisan} className="w-6 h-6 rounded-full object-cover" />
                      <span className="text-[#68615A] text-[13px]">By {item.artisan}</span>
                    </div>
                    <div className="flex items-center bg-[#F1F7FD] px-2.5 py-1 rounded gap-1.5">
                      <svg className="w-3.5 h-3.5 text-[#407BBA]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <span className="text-[#407BBA] text-xs font-semibold">{item.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <span className="material-symbols-outlined text-4xl text-[#dec0bc] mb-2">search_off</span>
              <p className="text-[#786c69]">No products match your current filters.</p>
            </div>
          )}
        </div>
      </main>

      {/* -------------------- PRODUCT DETAIL MODAL -------------------- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setSelectedProduct(null)}>
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col md:flex-row animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-gray-100 transition-colors z-20 shadow-sm">
              <span className="material-symbols-outlined text-gray-800 block">close</span>
            </button>
            <div className="w-full md:w-1/2 h-72 md:h-auto relative bg-gray-100 shrink-0">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
              {selectedProduct.badge && <div className={`absolute top-6 left-6 px-4 py-1.5 text-xs font-semibold tracking-wide rounded-full shadow-sm ${selectedProduct.badge.color}`}>{selectedProduct.badge.text}</div>}
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col bg-[#FCFAFC]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-[#b24d42] uppercase tracking-wider">{selectedProduct.category}</span>
                <div className="flex items-center gap-1.5 text-[#407BBA] bg-[#F1F7FD] px-2.5 py-1 rounded-md">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-sm font-bold">{selectedProduct.rating}</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-[#332F2A] mb-2 leading-tight">{selectedProduct.title}</h2>
              <p className="text-2xl text-[#AF5B4D] font-semibold mb-6">{selectedProduct.price}</p>
              <p className="text-[#68615A] leading-relaxed mb-8">{selectedProduct.description}</p>
              <div className="bg-[#f3ebe4] rounded-2xl p-5 mb-8 border border-[#e8dcd0]">
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#e8dcd0]/60">
                  <img src={selectedProduct.avatar} alt={selectedProduct.artisan} className="w-12 h-12 rounded-full object-cover shadow-sm border-2 border-white" />
                  <div>
                    <p className="text-xs font-medium text-[#786c69] uppercase tracking-wide">Crafted by</p>
                    <p className="font-bold text-[#4A4238] text-lg">{selectedProduct.artisan}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#786c69] uppercase tracking-wide mb-1">Guild / Collective</p>
                  <p className="font-semibold text-[#5e514d] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#b24d42]">storefront</span>
                    {selectedProduct.guild}
                  </p>
                </div>
              </div>
              
              {/* Product Modal Actions */}
              <div className="mt-auto flex gap-4 pt-2">
                <button onClick={(e) => handleAddToCart(selectedProduct, e)} className={`flex-1 text-white py-3.5 rounded-full font-semibold text-lg shadow-md transition-all active:scale-[0.98] ${isAddedToCart ? 'bg-green-600 hover:bg-green-700' : 'bg-[#AF5B4D] hover:bg-[#9b3a32]'}`}>
                  {isAddedToCart ? "Added to Cart! ✓" : "Add to Cart"}
                </button>
                <button onClick={(e) => toggleWishlist(selectedProduct.id, e)} className={`w-14 h-14 border-2 rounded-full transition-colors flex items-center justify-center shrink-0 ${wishlist.includes(selectedProduct.id) ? 'border-[#AF5B4D] bg-[#AF5B4D]/5' : 'border-[#e8dcd0] hover:border-[#AF5B4D]'}`}>
                  <svg className={`w-6 h-6 transition-colors ${wishlist.includes(selectedProduct.id) ? 'text-[#AF5B4D]' : 'text-[#8B847A]'}`} fill={wishlist.includes(selectedProduct.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- CART SLIDE-OUT PANEL -------------------- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-[#FCFAFC] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-6 border-b border-[#e8dcd0] bg-white shrink-0">
              <h2 className="text-2xl font-bold text-[#332F2A] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#AF5B4D]">shopping_bag</span> My Cart
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
                <span className="material-symbols-outlined block">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                 <div className="text-center mt-12">
                   <span className="material-symbols-outlined text-5xl text-[#dec0bc] mb-4">production_quantity_limits</span>
                   <p className="text-[#786c69]">Your cart is currently empty.</p>
                 </div>
              ) : (
                 cart.map((item, idx) => (
                    <div key={idx} className="flex gap-4 bg-white p-3 rounded-2xl border border-[#e8dcd0] shadow-sm relative group">
                       <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                       <div className="flex-1 pr-6">
                          <h4 className="font-semibold text-[#332F2A] text-sm">{item.title}</h4>
                          <p className="text-[#8B847A] text-[11px] mt-1 line-clamp-1">{item.guild}</p>
                          <p className="text-[#AF5B4D] font-bold mt-2">{item.price}</p>
                       </div>
                       <button onClick={() => removeFromCart(idx)} className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors">
                          <span className="material-symbols-outlined text-xl">delete</span>
                       </button>
                    </div>
                 ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#e8dcd0] shrink-0">
                 <div className="flex justify-between items-center mb-6">
                    <span className="text-[#68615A] font-medium text-lg">Subtotal</span>
                    <span className="text-2xl font-bold text-[#332F2A]">₹{cartTotal.toLocaleString('en-IN')}</span>
                 </div>
                 <button className="w-full bg-[#AF5B4D] text-white py-4 rounded-full font-bold text-lg hover:bg-[#9b3a32] shadow-md transition-all active:scale-[0.98]">
                   Proceed to Checkout
                 </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* -------------------- WISHLIST SLIDE-OUT PANEL -------------------- */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsWishlistOpen(false)}></div>
          <div className="relative w-full max-w-md bg-[#FCFAFC] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-6 border-b border-[#e8dcd0] bg-white shrink-0">
              <h2 className="text-2xl font-bold text-[#332F2A] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#AF5B4D]" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span> Wishlist
              </h2>
              <button onClick={() => setIsWishlistOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
                <span className="material-symbols-outlined block">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistProducts.length === 0 ? (
                 <div className="text-center mt-12">
                   <span className="material-symbols-outlined text-5xl text-[#dec0bc] mb-4">heart_broken</span>
                   <p className="text-[#786c69]">You haven't saved any items yet.</p>
                 </div>
              ) : (
                 wishlistProducts.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-white p-3 rounded-2xl border border-[#e8dcd0] shadow-sm relative group">
                       <img src={item.image} alt={item.title} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                       <div className="flex-1 flex flex-col pr-6">
                          <h4 className="font-semibold text-[#332F2A] text-sm">{item.title}</h4>
                          <p className="text-[#AF5B4D] font-bold mt-1">{item.price}</p>
                          <button 
                            onClick={() => { handleAddToCart(item); toggleWishlist(item.id); setIsWishlistOpen(false); setIsCartOpen(true); }} 
                            className="mt-auto text-xs font-semibold bg-[#f3ebe4] text-[#AF5B4D] py-2 px-3 rounded-lg w-fit hover:bg-[#ebdfd6] transition-colors"
                          >
                            Move to Cart
                          </button>
                       </div>
                       <button onClick={() => toggleWishlist(item.id)} className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors">
                          <span className="material-symbols-outlined text-xl">close</span>
                       </button>
                    </div>
                 ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}