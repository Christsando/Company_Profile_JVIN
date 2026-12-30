// PACKAGING SECTION
function createCardPackaging({ img, number, title, subtitle, color }) {
    return `
    <div class="relative h-[280px] md:w-[300px] lg:w-[250px]">
        <img src="${img}" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent"></div>

        <div class="absolute top-0 left-4 -mt-2 z-20">
            <div class="relative ${color} w-14 lg:w-20 h-20 flex items-center justify-center text-white font-bold text-2xl lg:text-3xl">
                
                <div class="absolute -bottom-4 lg:-bottom-7 left-1/2 -translate-x-1/2 w-0 h-0
                    border-l-[28px] lg:border-l-[40px] border-l-transparent 
                    border-r-[28px] lg:border-r-[40px] border-r-transparent 
                    border-t-[16px] lg:border-t-[28px] ${color.replace('bg-', 'border-t-')}">
                </div>

                ${number}
            </div>
        </div>

        <div class="absolute left-24 w-full top-6 md:left-20 md:w-12 lg:top-6 lg:left-[110px] lg:w-20">
            <h2 class="text-white text-left text-sm md:text-lg font-bold font-lato">${title}</h2>
            <p class="text-white text-left text-sm font-lato">${subtitle}</p>
        </div>
    </div>
    `;
}

// CHARCOAL PROCESS
function createCardProcess({ img, number, title, subtitle, color }, index) {
    const offsetClass = index === 1 ? 'ml-10 md:ml-0' : '';

    return `
    <div class="relative w-[220px] h-[200px] md:h-[280px] md:w-[220px] lg:w-[310px] lg:h-[320px] ${offsetClass}">
        <img src="${img}" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent"></div>

        <div>
            <div class="absolute top-0 left-4 -mt-2 z-20">
                
                <!-- badge number -->
                <div class="relative ${color} w-14 lg:w-20 h-20 flex items-center justify-center text-white font-bold text-2xl lg:text-3xl">
                
                    <div class="absolute -bottom-4 lg:-bottom-7 left-1/2 -translate-x-1/2 w-0 h-0
                        border-l-[28px] lg:border-l-[40px] border-l-transparent 
                        border-r-[28px] lg:border-r-[40px] border-r-transparent 
                        border-t-[16px] lg:border-t-[28px] ${color.replace('bg-', 'border-t-')}">
                    </div>

                    ${number}
                </div>

            </div>

            <!-- title and subtitle -->
            <div class="absolute flex flex-col top-6 right-10 w-24 md:right-4 md:w-[110px] lg:right-10 lg:w-40">
                <h2 class="text-white text-left text-sm lg:text-xl font-bold font-lato">${title}</h2>
                <p class="text-white text-left text-sm  font-lato">${subtitle}</p>
            </div>
        </div>

    </div>
    `;
}

// PRODUCTS SECTION
function createCardProduct1({ img }) {
    return `
        <div class="bg-[#EAE0D2] rounded-md md:rounded-none">

            <!-- desktop screen -->
            <div class="flex flex-col">
                <img src=${img} alt="cube-sisha" class="rounded-t-md md:rounded-t-none h-32 md:h-52 w-full object-center object-cover"/>
                <div class="px-4 py-4 flex flex-col gap-2 md:gap-4">
                    <p class="tracking-widest text-xs font-semibold text-[#815032]">01  /  SHISHA CHARCOAL</p>
                    <a href="product-hexagonal.html" class="cursor-pointer font-playfair text-xl md:text-3xl text-[#231C18] flex justify-between items-center">
                        HEXAGONAL FOR SISHA
                        <span class="text-2xl">↗</span>
                    </a>
                    <p class="text-[#655851] text-justify">Hexagonal briquettes are designed for longer sessions and higher efficiency, making them suitable for heavy usage.</p>
                </div>
            </div>
        </div>
    `;
}

function createCardProduct2({ img }) {
    return `
        <div class="bg-[#EAE0D2] rounded-md md:rounded-none">

            <!-- desktop screen -->
            <div class="flex flex-col">
                <img src=${img} alt="cube-sisha" class="rounded-t-md md:rounded-t-none h-32 md:h-52 w-full object-center object-cover"/>
                <div class="px-4 py-4 flex flex-col gap-2 md:gap-4">
                    <p class="tracking-widest text-xs font-semibold text-[#815032]">02  /  SHISHA CHARCOAL</p>
                    <a href="product-cube.html" class="cursor-pointer font-playfair text-xl md:text-3xl text-[#231C18] flex justify-between items-center">
                        CUBE FOR SISHA
                        <span class="text-2xl">↗</span>
                    </a>
                    <p class="text-[#655851] text-justify">Cube briquettes are the most popular choice for shisha users due to
                        their balance between heat and durability.</p>
                </div>
            </div>
        </div>
    `;
}

// navbar
function setActiveNav() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // Desktop
    document.querySelectorAll(".nav-link a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // Mobile
    document.querySelectorAll("#mobile-menu a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
}