const keranjang = [
  { nama: "Buku Tulis", harga: 5000, qty: 3 },
  { nama: "Pensil", harga: 2000, qty: 5 },
  { nama: "Penghapus", harga: 1500, qty: 2 },
  { nama: "Penggaris", harga: 3000, qty: 1 },
]

function totalBelanja(arr) {
  const total = 0
  for (let f = 0; f < arr.length; f++) {
    total = total + (arr[f].harga * arr[f].qty);
  }
  return total
}
console.log(totalBelanja(keranjang))