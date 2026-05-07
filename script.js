// Inisialisasi Ikon Lucide
lucide.createIcons();

// --- KONFIGURASI ---
const waNumber = "6281234567890"; // GANTI NOMOR WHATSAPP DI SINI
// -------------------

let cart = [];

// Fungsi Buka/Tutup Modal
function toggleModal(id) {
    const modal = document.getElementById(id);
    modal.classList.toggle('hidden');
}

// Tambah ke Keranjang
function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    
    // Tampilkan tombol keranjang melayang
    const cartBtn = document.getElementById('cartButton');
    cartBtn.classList.remove('hidden');

    // Beri feedback visual pada tombol yang diklik
    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = "Berhasil!";
    btn.classList.replace('bg-white', 'bg-green-500');
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.replace('bg-green-500', 'bg-white');
    }, 1000);
}

// Update Tampilan Keranjang
function updateCart() {
    const itemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const totalPriceElement = document.getElementById('totalPrice');
    
    itemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        itemsContainer.innerHTML += `
            <div class="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                <div>
                    <p class="font-bold text-sm text-white">${item.name}</p>
                    <p class="text-xs text-red-400 uppercase tracking-widest font-semibold">Rp ${item.price.toLocaleString()}</p>
                </div>
                <button onclick="removeItem(${index})" class="text-zinc-600 hover:text-red-500 transition">
                    <i data-lucide="trash-2" class="w-5 h-5"></i>
                </button>
            </div>
        `;
    });

    cartCount.innerText = cart.length;
    totalPriceElement.innerText = `Rp ${total.toLocaleString()}`;
    
    // Refresh ikon untuk item yang baru dibuat
    lucide.createIcons();
}

// Hapus Item
function removeItem(index) {
    cart.splice(index, 1);
    if (cart.length === 0) {
        document.getElementById('cartButton').classList.add('hidden');
        toggleModal('cartModal');
    }
    updateCart();
}

// Fungsi Checkout WhatsApp
function checkoutWhatsApp() {
    if (cart.length === 0) return;

    let total = 0;
    let listBelanja = "";
    
    cart.forEach((item, i) => {
        listBelanja += `${i + 1}. ${item.name} (Rp ${item.price.toLocaleString()})\n`;
        total += item.price;
    });

    const formatPesan = `*ORDER THRIFT - DREAMY*%0A` +
        `----------------------------------%0A` +
        `*Daftar Belanja:*%0A${encodeURIComponent(listBelanja)}%0A` +
        `*Total: Rp ${total.toLocaleString()}*%0A` +
        `----------------------------------%0A` +
        `*Data Pemesan:*%0A` +
        `Nama: %0A` +
        `Alamat: %0A` +
        `No. HP: %0A` +
        `----------------------------------%0A` +
        `_Segera diproses ya bro! 🕸️_`;

    window.open(`https://wa.me/${waNumber}?text=${formatPesan}`, '_blank');
}
