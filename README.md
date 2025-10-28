# Aplikasi Daftar Belanja (Shopping List App)

## Deskripsi Singkat

Aplikasi Daftar Belanja adalah aplikasi web sederhana yang dibangun dengan React untuk membantu pengguna mengelola daftar belanja mereka. Pengguna dapat menambah item baru, menandai item yang sudah dibeli, dan menghapus item dari daftar.

## Fitur Utama

- ✅ Menambah item belanja baru
- ✅ Menandai item sebagai sudah dibeli/belum
- ✅ Menghapus item dari daftar
- ✅ Statistik progres belanja
- ✅ Tampilan responsif dan user-friendly

## Komponen Utama

### 1. App (Komponen Utama)

- Mengelola state global aplikasi (daftar items)
- Menyediakan fungsi-fungsi handler untuk operasi CRUD
- Merender semua komponen lainnya

### 2. Header

- Menampilkan judul aplikasi
- Komponen presentasional sederhana

### 3. AddItem

- Form untuk menambah item baru
- Menggunakan state lokal untuk mengontrol input

### 4. ItemList

- Menampilkan daftar semua item
- Menghitung dan menampilkan statistik progres
- Merender komponen Item untuk setiap item

### 5. Item

- Menampilkan satu item belanja
- Checkbox untuk menandai status
- Tombol hapus

## Penggunaan Props dan State

### Penggunaan STATE:

1. **App Component**:

   - `items`: Array yang menyimpan semua item belanja
   - State ini dikelola di komponen tertinggi dan di-share ke komponen anak

2. **AddItem Component**:
   - `inputValue`: State lokal untuk mengontrol nilai input form

### Penggunaan PROPS:

1. **App → Header**:

   - `title` (string): Judul aplikasi

2. **App → AddItem**:

   - `onAddItem` (function): Fungsi untuk menambah item baru

3. **App → ItemList**:

   - `items` (array): Daftar item belanja
   - `onToggleItem` (function): Fungsi untuk mengubah status item
   - `onDeleteItem` (function): Fungsi untuk menghapus item

4. **ItemList → Item**:
   - `item` (object): Data satu item
   - `onToggle` (function): Fungsi untuk toggle status
   - `onDelete` (function): Fungsi untuk menghapus item

## Cara Menjalankan

1. Install dependencies:

```bash
npm install
```
"# frond-End" 
