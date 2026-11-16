import { organizations } from "./organizations"
import { internshipPhotos } from "./internshipPhotos"
export const galleryCategories = [
  "Internship",
  "Campus Activities",
  "Certifications",
  "Organization",
] as const
export type GalleryCategory = typeof galleryCategories[number]
export interface GalleryEntry {
  id: string
  image: string
  title: string
  category: GalleryCategory
  description: string
  date?: string
  alt: string
  placeholder?: boolean
}
// Keep content separate from presentation. A future authenticated API can return this same shape.
export const galleryEntries: GalleryEntry[] = [
  ...internshipPhotos.map((photo, index) => ({
    id: `internship-photo-${index + 1}`,
    image: photo.src,
    title: photo.caption,
    category: "Internship" as const,
    description: "Dokumentasi foto bersama selama internship.",
    alt: photo.alt,
  })),
  {
    "id": "bnsp-assessment",
    "image": "/images/gallery/activity/sertifikasi_bnsp.jpeg",
    "title": "Konsultasi saat Sertifikasi BNSP",
    "category": "Certifications",
    "description": "Dokumentasi kegiatan sertifikasi BNSP.",
    "alt": "Kegiatan sertifikasi BNSP bersama peserta lain di meja laptop"
  },
  {
    "id": "bnsp-participants",
    "image": "/images/gallery/activity/sertifikasi_bnsp1.jpeg",
    "title": "Peserta sertifikasi BNSP kompeten",
    "category": "Certifications",
    "description": "Foto bersama saat kegiatan sertifikasi BNSP.",
    "alt": "Foto bersama peserta kegiatan sertifikasi BNSP di dalam ruangan"
  },
  {
    "id": "campus-kkn-1",
    "image": "/images/gallery/activity/kkn1.jpeg",
    "title": "Kegiatan KKN",
    "category": "Campus Activities",
    "description": "Dokumentasi kegiatan Kuliah Kerja Nyata bersama kelompok.",
    "alt": "Foto kelompok KKN mengenakan jas almamater di depan bangunan"
  },
  {
    "id": "campus-kkn-2",
    "image": "/images/gallery/activity/kkn2.jpeg",
    "title": "Penerjunan kelompok KKN",
    "category": "Campus Activities",
    "description": "Foto bersama kelompok Kuliah Kerja Nyata.",
    "alt": "Foto bersama kelompok KKN di area luar ruangan"
  },
  {
    "id": "campus-capstone",
    "image": "/images/gallery/activity/campusactivity_pameran_capstone.jpeg",
    "title": "Pameran capstone",
    "category": "Campus Activities",
    "description": "Dokumentasi bersama teman-teman saat pameran capstone.",
    "alt": "Foto bersama teman-teman di lokasi pameran capstone"
  },
  {
    "id": "campus-coursework",
    "image": "/images/gallery/activity/campus_activity.jpeg",
    "title": "Tugas kuliah bersama tim",
    "category": "Campus Activities",
    "description": "Dokumentasi kegiatan tugas kuliah bersama teman satu tim.",
    "alt": "Foto tim tugas kuliah dengan laptop di koridor kampus"
  },
  {
    id: "campus-capstone-team",
    image: "/images/gallery/activity/campusactivity_capstone.jpeg",
    title: "Selebrasi akhir Tim Capstone",
    category: "Campus Activities",
    description: "Dokumentasi kegiatan capstone bersama tim di kampus.",
    alt: "Foto empat anggota tim capstone dengan laptop di depan gedung kampus",
  },
  ...organizations.flatMap((entry) =>
    entry.photos.map((photo, index) => ({
      id: `${entry.id}-photo-${index + 1}`,
      image: photo.src,
      title: photo.caption,
      category: "Organization" as const,
      description: `${entry.role} — ${entry.organization}`,
      date: entry.period,
      alt: photo.alt,
    })),
  ),
]
