import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";

export default function DesaMapPage() {
  const desaList = [
    { nama: "Desa Mekarjaya", kecamatan: "Cilaatak" },
    { nama: "Desa Sumberagung", kecamatan: "Pesanggeran" },
    { nama: "Desa Karangmulya", kecamatan: "Paciaherang" },
    { nama: "Desa Kandangan", kecamatan: "Fedungwaru" },
    { nama: "Desa Sumberrejo", kecamatan: "Venosalam" },
    { nama: "Desa Sidomulyo", kecamatan: "Bantbanglipuro" },
    { nama: "Desa Tamanan", kecamatan: "Tamanan" },
    { nama: "Desa Sooko", kecamatan: "Zooko" },
    { nama: "Desa Tegalmunjung", kecamatan: "Panggilan" },
    { nama: "Desa Tambakrejo", kecamatan: "Jombang" },
    { nama: "Desa Sooko", kecamatan: "Sooko" },
    { nama: "Desa Girimulyo", kecamatan: "Panggen" }
  ];

  return (
    <div className="min-h-screen bg-white p-6">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800">Kumpulan Peta Desa</h1>
        <p className="text-lg text-gray-500">
          Telusuri dan temukan peta-peta desa dari berbagai wilayah.
        </p>
      </header>

      <div className="flex justify-center mb-10">
        <div className="flex w-full max-w-xl gap-2">
          <Input placeholder="Search" className="rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {desaList.map((desa, i) => (
          <Card key={i} className="rounded-xl border">
            <CardContent className="p-4">
              <img
                src={`https://source.unsplash.com/400x200/?village,map,${i}`}
                alt={`Peta ${desa.nama}`}
                className="rounded-md mb-4 w-full h-40 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-800">{desa.nama}</h3>
              <p className="text-sm text-gray-600 mb-2">Kecamatan {desa.kecamatan}</p>
              <Button className="w-full rounded-md bg-gray-800 text-white">
                <MapPin className="h-4 w-4 mr-2" /> Lihat Peta
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
