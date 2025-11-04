import FotoBiodata from "../assets/foto_biodata.jpg";

const About = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md p-6 rounded-xl mt-8">
      <div className="text-center">
        {/* Foto Profil */}
        <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden border-2 border-gray-400">
          <img
            src={FotoBiodata}
            alt="Foto Profil"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>

        <h2 className="text-2xl font-bold mb-4 text-blue-700">Tentang Saya</h2>
      </div>

      {/* Informasi Biodata dengan titik dua sejajar */}
      <div className="space-y-3 text-gray-700">
        <div className="flex">
          <strong className="w-48">Nama</strong>
          <span>: Anggi Jenifer Pratasik</span>
        </div>
        <div className="flex">
          <strong className="w-48">Tempat, Tanggal Lahir</strong>
          <span>: Kotamobagu, 29 Agustus 2005</span>
        </div>
        <div className="flex">
          <strong className="w-48">Status</strong>
          <span>: Mahasiswa</span>
        </div>
        <div className="flex">
          <strong className="w-48">Jurusan</strong>
          <span>: Sistem Informasi</span>
        </div>
        <div className="flex">
          <strong className="w-48">NIM</strong>
          <span>: 105012310069</span>
        </div>

        <div className="flex">
          <strong className="w-48">Tempat Tinggal</strong>
          <span>: Kanaan</span>
        </div>
        <div className="flex">
          <strong className="w-48">Email</strong>
          <span>: S22219016@student.unklab.ac.id</span>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-3">Tentang Saya</h3>
          <p className="text-gray-700 leading-relaxed">
            Saya adalah mahasiswa yang berkuliah di Universitas Klabat yang
            memilih Fakultas Ilmu Komputer di Jurusan Sistem Informasi. Saya
            memilih minat di bidang bisnis dan Teknologi, saya juga suka
            menggambar yang dapat melatih tingkat kreativitas saya dalam
            berkarya selama berkuliah. saya juga memiliki hobi untuk membaca
            manga dan juga menonton anime, terlebih genre fantasi. memilikih
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
