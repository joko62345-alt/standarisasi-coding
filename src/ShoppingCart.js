const DEFAULT_QUANTITY = 1;

/**
 * Memastikan item memiliki nama dan harga yang valid.
 * @param {{name: string, price: number}} item - Item yang diperiksa
 * @throws {Error} Jika data item tidak valid
 */
function validateItem(item) {
  if (!item || !item.name || !Number.isFinite(item.price)) {
    throw new Error('Invalid item');
  }
  if (item.price < 0) {
    throw new Error('Price cannot be negative');
  }
}

/**
 * Menentukan jumlah item. Nilai kosong atau 0 memakai jumlah bawaan.
 * @param {number} [quantity] - Jumlah yang diminta
 * @returns {number} Jumlah yang valid
 * @throws {Error} Jika jumlah bukan angka positif
 */
function resolveQuantity(quantity) {
  const resolved = quantity || DEFAULT_QUANTITY;
  if (!Number.isFinite(resolved) || resolved < 0) {
    throw new Error('Quantity must be a positive number');
  }
  return resolved;
}

/**
 * Memastikan rate berupa angka desimal antara 0 dan 1.
 * @param {number} rate - Nilai yang diperiksa
 * @param {string} label - Nama rate untuk pesan error
 * @throws {Error} Jika rate bukan angka atau di luar rentang
 */
function validateRate(rate, label) {
  if (!Number.isFinite(rate) || rate < 0 || rate > 1) {
    throw new Error(`Invalid ${label} rate: must be a number between 0 and 1`);
  }
}

/** Keranjang belanja sederhana. */
class ShoppingCart {
  /** Membuat keranjang kosong. */
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan item, atau menambah jumlahnya jika nama sudah ada.
   * @param {{name: string, price: number, quantity?: number}} item - Item baru
   */
  addItem(item) {
    validateItem(item);
    const quantity = resolveQuantity(item.quantity);
    const existing = this.items.find((entry) => entry.name === item.name);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ ...item, quantity });
    }
  }

  /**
   * Menghapus item berdasarkan nama.
   * @param {string} name - Nama item
   * @throws {Error} Jika item tidak ditemukan
   */
  removeItem(name) {
    const index = this.items.findIndex((entry) => entry.name === name);
    if (index === -1) {
      throw new Error('Item not found');
    }
    this.items.splice(index, 1);
  }

  /** @returns {number} Total harga sebelum diskon dan pajak */
  calculateSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  /**
   * Menghitung total setelah diskon, lalu pajak, dibulatkan.
   * @param {number} [discountRate=0] - Diskon, 0 sampai 1
   * @param {number} [taxRate=0] - Pajak, 0 sampai 1
   * @returns {number} Total akhir
   */
  calculateTotal(discountRate = 0, taxRate = 0) {
    validateRate(discountRate, 'discount');
    validateRate(taxRate, 'tax');
    const afterDiscount = this.calculateSubtotal() * (1 - discountRate);
    return Math.round(afterDiscount * (1 + taxRate));
  }

  /** @returns {number} Jumlah seluruh unit dalam keranjang */
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /** Mengosongkan keranjang. */
  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
